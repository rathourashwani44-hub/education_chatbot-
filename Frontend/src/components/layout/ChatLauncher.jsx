import { Link } from 'react-router-dom';

/** Floating "ask the AI" button, always visible on the home page. Opens /chat (sign-in is enforced by the route). */
export default function ChatLauncher() {
  return (
    <Link to="/chat" className="chat-launcher" aria-label="Open the AI assistant" title="Ask the AI assistant">
      <span className="chat-launcher-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8A8.5 8.5 0 0 1 12.5 20a8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3h.5A8.5 8.5 0 0 1 21 11v.5z" />
          <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.6" />
        </svg>
        <span className="chat-launcher-dot" />
      </span>
      <span className="chat-launcher-label">Ask AI</span>
    </Link>
  );
}
