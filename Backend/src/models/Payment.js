import mongoose from 'mongoose';


const paymentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    plan: { type: String, enum: ['plus', 'premium', 'diamond'], required: true },
    amount: Number, // smallest currency unit (centavos)
    currency: { type: String, default: 'brl' },
    status: { type: String, enum: ['pending', 'paid', 'failed', 'canceled'], default: 'pending' },
    stripeSessionId: { type: String, index: true },
    stripeInvoiceId: { type: String, unique: true, sparse: true },
    stripeSubscriptionId: String,
    paymentMethodType: String,
    cardBrand: String,
    cardLast4: String,
    paidAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model('Payment', paymentSchema);
