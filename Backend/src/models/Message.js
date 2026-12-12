import mongoose from 'mongoose';

// Every message of a conversation, kept permanently so the student can reopen it at any time.
const messageSchema = new mongoose.Schema(
  {
    conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: ['user', 'bot'], required: true },
    text: { type: String, default: '', maxlength: 100000 },
    image: { type: String, default: null }, // data: URL of a (resized) uploaded picture
  },
  { timestamps: true }
);

messageSchema.index({ conversation: 1, createdAt: 1 });

export default mongoose.model('Message', messageSchema);
