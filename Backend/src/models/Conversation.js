import mongoose from 'mongoose';

// One saved chat thread per conversation the student started. Lists in the sidebar come from here.
const conversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'New conversation', trim: true, maxlength: 120 },
  },
  { timestamps: true }
);

conversationSchema.index({ user: 1, updatedAt: -1 });

export default mongoose.model('Conversation', conversationSchema);
