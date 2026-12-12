import { api } from '../../../api';

// Conversations and messages are stored on the server, so they are available on every device.

export const listConversations = async () => (await api('/api/chat/conversations')).conversations;

export const getMessages = async (conversationId) =>
  (await api(`/api/chat/conversations/${conversationId}/messages`)).messages;

/**
 * @param {{conversationId: string|null, text: string, file: {data: string, mime_type: string}|null}} payload
 * @returns {Promise<{conversation, userMessage, botMessage}>}
 */
export const sendMessage = ({ conversationId, text, file }) =>
  api('/api/chat', { method: 'POST', body: { conversationId, text, file } });

export const deleteConversation = (conversationId) =>
  api(`/api/chat/conversations/${conversationId}`, { method: 'DELETE' });

export const clearAllConversations = () => api('/api/chat/conversations', { method: 'DELETE' });
