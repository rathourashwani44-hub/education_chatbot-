import { api } from '../../../api';

/**
 * Sends the message to OUR server (/api/chat), which holds the Gemini key and checks the user is signed in.
 * @param {string} text
 * @param {{data: string, mime_type: string} | null} file  base64 image (no data: prefix)
 */
export async function askGemini(text, file) {
  try {
    const { text: reply } = await api('/api/chat', { method: 'POST', body: { text, file } });
    return reply;
  } catch (err) {
    if (err.status === 401) throw new Error('Your session expired. Please sign in again.');
    throw err;
  }
}
