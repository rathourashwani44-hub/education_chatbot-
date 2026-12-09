import mongoose from 'mongoose';

export const PLAN_IDS = ['none', 'plus', 'premium', 'diamond'];

const userSchema = new mongoose.Schema(
  {
    // --- identity / auth ---
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, select: false }, 
    avatar: String,
    googleId: { type: String, index: true, sparse: true },
    githubId: { type: String, index: true, sparse: true },
    facebookId: { type: String, index: true, sparse: true },

    // --- subscription (written only by the payment routes / Stripe webhook) ---
    stripeCustomerId: String,
    plan: { type: String, enum: PLAN_IDS, default: 'none' },
    subscriptionStatus: { type: String, default: 'inactive' }, 
    courseLimit: { type: Number, default: 0 },
  },
  { timestamps: true }
);

userSchema.virtual('isPremium').get(function () {
  return this.plan !== 'none' && this.subscriptionStatus === 'active';
});

userSchema.methods.toSafe = function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    avatar: this.avatar,
    plan: this.plan,
    subscriptionStatus: this.subscriptionStatus,
    isPremium: this.isPremium,
  };
};

export default mongoose.model('User', userSchema);
