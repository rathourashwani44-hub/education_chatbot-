import express, { Router } from 'express';
import Stripe from 'stripe';
import requireAuth from '../middleware/requireAuth.js';
import User from '../models/User.js';
import Payment from '../models/Payment.js';
import { CLIENT_URL, IS_PRODUCTION } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_missing');

const PLANS = {
  plus: { priceId: process.env.STRIPE_PRICE_PLUS, amount: 1990, courseLimit: 5 },
  premium: { priceId: process.env.STRIPE_PRICE_PREMIUM, amount: 3990, courseLimit: 10 },
  diamond: { priceId: process.env.STRIPE_PRICE_DIAMOND, amount: 6990, courseLimit: 20 },
};

async function recordPaid({ userId, plan, invoiceId, subscriptionId, sessionId, amount, currency, card }) {
  if (!PLANS[plan]) throw new Error(`Unknown plan "${plan}"`);

  let doc = invoiceId ? await Payment.findOne({ stripeInvoiceId: invoiceId }) : null;
  if (!doc && sessionId) doc = await Payment.findOne({ stripeSessionId: sessionId });
  if (!doc) doc = await Payment.findOne({ user: userId, plan, status: 'pending' }).sort({ createdAt: -1 });
  if (!doc) doc = new Payment({ user: userId, plan });

  Object.assign(doc, {
    status: 'paid',
    amount: amount ?? doc.amount ?? PLANS[plan].amount,
    currency: currency || doc.currency,
    stripeInvoiceId: invoiceId || doc.stripeInvoiceId,
    stripeSubscriptionId: subscriptionId || doc.stripeSubscriptionId,
    stripeSessionId: sessionId || doc.stripeSessionId,
    paymentMethodType: card?.type ?? doc.paymentMethodType,
    cardBrand: card?.brand ?? doc.cardBrand,
    cardLast4: card?.last4 ?? doc.cardLast4,
    paidAt: doc.paidAt || new Date(),
  });
  await doc.save();

  await User.findByIdAndUpdate(userId, {
    plan,
    subscriptionStatus: 'active',
    courseLimit: PLANS[plan].courseLimit,
  });
  return doc;
}


async function cardFromSubscription(subscriptionId) {
  try {
    const sub = await stripe.subscriptions.retrieve(subscriptionId, { expand: ['default_payment_method'] });
    const pm = sub.default_payment_method;
    return pm && typeof pm === 'object' ? { type: pm.type, brand: pm.card?.brand, last4: pm.card?.last4 } : null;
  } catch {
    return null;
  }
}

const subscriptionIdOf = (invoice) =>
  (typeof invoice.subscription === 'string' ? invoice.subscription : invoice.subscription?.id) ||
  invoice.parent?.subscription_details?.subscription ||
  null;

// ---------- Signed-in user picks a plan -> Stripe Checkout ----------
router.post('/create-checkout-session', requireAuth, async (req, res) => {
  try {
    const planId = req.body?.plan;
    const plan = PLANS[planId];
    if (!plan) return res.status(400).json({ message: 'Invalid plan.' });
    if (!plan.priceId || !process.env.STRIPE_SECRET_KEY)
      return res.status(503).json({ message: 'Payments are not configured on the server yet.' });

    const user = req.user;
    if (user.isPremium)
      return res.status(409).json({ message: `You already have an active ${user.plan.toUpperCase()} plan.` });

    if (!user.stripeCustomerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: { userId: String(user._id) },
      });
      user.stripeCustomerId = customer.id;
      await user.save();
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      customer: user.stripeCustomerId,
      line_items: [{ price: plan.priceId, quantity: 1 }],
      metadata: { userId: String(user._id), plan: planId },
      subscription_data: { metadata: { userId: String(user._id), plan: planId } },
      success_url: `${CLIENT_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/payment/cancel`,
    });

    await Payment.create({
      user: user._id,
      plan: planId,
      amount: plan.amount,
      status: 'pending',
      stripeSessionId: session.id,
    });

    res.json({ url: session.url });
  } catch (e) {
    console.error('checkout error:', e.type || '', e.message);
    res.status(500).json({
      message: 'Could not start checkout. Please try again.',
      ...(IS_PRODUCTION ? {} : { detail: e.message }),
    });
  }
});

router.get('/confirm', requireAuth, async (req, res) => {
  try {
    const { session_id: sessionId } = req.query;
    if (typeof sessionId !== 'string' || !sessionId.startsWith('cs_'))
      return res.status(400).json({ message: 'Missing session.' });

    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.metadata?.userId !== String(req.user._id))
      return res.status(403).json({ message: 'This payment belongs to a different account.' });

    if (session.payment_status !== 'paid') return res.json({ status: 'pending' });

    const invoice = session.invoice
      ? await stripe.invoices.retrieve(typeof session.invoice === 'string' ? session.invoice : session.invoice.id)
      : null;
    const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;

    await recordPaid({
      userId: req.user._id,
      plan: session.metadata.plan,
      invoiceId: invoice?.id,
      subscriptionId,
      sessionId,
      amount: session.amount_total,
      currency: session.currency,
      card: subscriptionId ? await cardFromSubscription(subscriptionId) : null,
    });

    const fresh = await User.findById(req.user._id);
    res.json({ status: 'paid', user: fresh.toSafe() });
  } catch (e) {
    console.error('confirm error:', e.message);
    res.status(500).json({ message: 'Could not verify the payment.' });
  }
});

router.get('/history', requireAuth, asyncHandler(async (req, res) => {
  const payments = await Payment.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
  res.json({ payments });
}));

export const webhookParser = express.raw({ type: 'application/json' });

export async function webhook(req, res) {
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers['stripe-signature'],
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook error: ${err.message}`);
  }

  try {
    if (event.type === 'invoice.paid') {
      const invoice = event.data.object;
      const subscriptionId = subscriptionIdOf(invoice);
      if (subscriptionId) {
        const sub = await stripe.subscriptions.retrieve(subscriptionId);
        const { userId, plan } = sub.metadata || {};
        if (userId && plan) {
          await recordPaid({
            userId,
            plan,
            invoiceId: invoice.id,
            subscriptionId,
            amount: invoice.amount_paid,
            currency: invoice.currency,
            card: await cardFromSubscription(subscriptionId),
          });
        }
      }
    }

    if (event.type === 'invoice.payment_failed') {
      const subscriptionId = subscriptionIdOf(event.data.object);
      if (subscriptionId) {
        const sub = await stripe.subscriptions.retrieve(subscriptionId);
        if (sub.metadata?.userId)
          await User.findByIdAndUpdate(sub.metadata.userId, { subscriptionStatus: 'past_due' });
      }
    }

    if (event.type === 'customer.subscription.deleted') {
      const { userId } = event.data.object.metadata || {};
      if (userId)
        await User.findByIdAndUpdate(userId, { plan: 'none', subscriptionStatus: 'canceled', courseLimit: 0 });
    }

    res.json({ received: true });
  } catch (e) {
    console.error('webhook handler error:', e);
    res.status(500).send('Webhook handler failed');
  }
}

export default router;
