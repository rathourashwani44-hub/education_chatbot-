import { Router } from 'express';
import express from 'express';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import requireAuth from '../middleware/requireAuth.js';
import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import { generateReply } from '../services/gemini.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

// Every chat route needs a signed-in user, and every query is scoped to that user's id,
// so one student can never read or delete another student's conversations.
router.use(requireAuth);

const limiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'You are sending messages too fast. Wait a moment and try again.' },
});

const ALLOWED_MIME = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const HISTORY_MESSAGES = 20; // earlier messages sent to the AI so follow-up questions make sense
const MAX_TEXT = 8000;
const MAX_IMAGE_CHARS = 8_000_000; // base64 length, roughly 6 MB of picture

const isId = (value) => mongoose.isValidObjectId(value);

const titleFrom = (text, hasImage) => {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return hasImage ? 'Image question' : 'New conversation';
  return clean.length > 60 ? `${clean.slice(0, 57)}...` : clean;
};

const publicConversation = (c) => ({ id: String(c._id), title: c.title, updatedAt: c.updatedAt });
const publicMessage = (m) => ({ id: String(m._id), role: m.role, text: m.text, image: m.image || null, createdAt: m.createdAt });

// ---------- Conversation history ----------

// Sidebar list, newest first.
router.get('/conversations', asyncHandler(async (req, res) => {
  const list = await Conversation.find({ user: req.user._id }).sort({ updatedAt: -1 }).limit(200).lean();
  res.json({ conversations: list.map(publicConversation) });
}));

// All messages of one conversation, oldest first.
router.get('/conversations/:id/messages', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) return res.status(400).json({ message: 'Invalid conversation.' });
  const exists = await Conversation.exists({ _id: req.params.id, user: req.user._id });
  if (!exists) return res.status(404).json({ message: 'Conversation not found.' });

  const messages = await Message.find({ conversation: req.params.id, user: req.user._id })
    .sort({ createdAt: 1, _id: 1 })
    .limit(1000)
    .lean();
  res.json({ messages: messages.map(publicMessage) });
}));

router.delete('/conversations/:id', asyncHandler(async (req, res) => {
  if (!isId(req.params.id)) return res.status(400).json({ message: 'Invalid conversation.' });
  const removed = await Conversation.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!removed) return res.status(404).json({ message: 'Conversation not found.' });
  await Message.deleteMany({ conversation: removed._id, user: req.user._id });
  res.json({ ok: true });
}));

router.delete('/conversations', asyncHandler(async (req, res) => {
  await Promise.all([
    Message.deleteMany({ user: req.user._id }),
    Conversation.deleteMany({ user: req.user._id }),
  ]);
  res.json({ ok: true });
}));

// ---------- Send a message ----------
// Body: { conversationId?: string, text?: string, file?: { mime_type, data (base64) } }
// Omit conversationId to start a new conversation. Both the question and the answer are saved.
router.post('/', limiter, express.json({ limit: '12mb' }), asyncHandler(async (req, res) => {
  const { text, file, conversationId } = req.body ?? {};
  const hasText = typeof text === 'string' && text.trim().length > 0;
  const hasFile = !!file && typeof file.data === 'string' && file.data.length > 0 && ALLOWED_MIME.has(file.mime_type);

  if (!hasText && !hasFile) return res.status(400).json({ message: 'Send a message or an image.' });
  if (hasText && text.length > MAX_TEXT) return res.status(400).json({ message: 'Message is too long.' });
  if (hasFile && file.data.length > MAX_IMAGE_CHARS)
    return res.status(413).json({ message: 'That image is too large. Please choose a smaller one.' });
  if (conversationId && !isId(conversationId)) return res.status(400).json({ message: 'Invalid conversation.' });

  let conversation = null;
  if (conversationId) {
    conversation = await Conversation.findOne({ _id: conversationId, user: req.user._id });
    if (!conversation) return res.status(404).json({ message: 'Conversation not found.' });
  }

  // Recent turns give the AI context for follow-up questions. Images are not re-sent, only their text.
  const history = conversation
    ? (await Message.find({ conversation: conversation._id, user: req.user._id })
        .sort({ createdAt: -1, _id: -1 })
        .limit(HISTORY_MESSAGES)
        .lean()).reverse()
    : [];

  const parts = [];
  if (hasText) parts.push({ text: text.trim() });
  if (hasFile) parts.push({ inline_data: { mime_type: file.mime_type, data: file.data } });

  const contents = [
    ...history.map((m) => ({ role: m.role === 'bot' ? 'model' : 'user', parts: [{ text: m.text || '[image]' }] })),
    { role: 'user', parts },
  ];

  const result = await generateReply(contents);
  if (result.error) {
    const { status, message } = result.error;
    const busy = status === 429 || status === 503;
    return res.status(busy ? 503 : status === 504 ? 504 : 502).json({
      message: busy
        ? 'The AI is very busy right now. Please wait a few seconds and try again.'
        : message || 'The AI service returned an error.',
    });
  }

  if (!conversation) {
    conversation = await Conversation.create({ user: req.user._id, title: titleFrom(text, hasFile) });
  } else {
    await Conversation.updateOne({ _id: conversation._id }, { $set: { updatedAt: new Date() } });
  }

  const [userMsg, botMsg] = await Message.insertMany([
    {
      conversation: conversation._id,
      user: req.user._id,
      role: 'user',
      text: hasText ? text.trim() : '',
      image: hasFile ? `data:${file.mime_type};base64,${file.data}` : null,
    },
    { conversation: conversation._id, user: req.user._id, role: 'bot', text: result.text },
  ]);

  const fresh = await Conversation.findById(conversation._id).lean();
  res.json({
    conversation: publicConversation(fresh),
    userMessage: publicMessage(userMsg),
    botMessage: publicMessage(botMsg),
  });
}));

export default router;
