import { useState } from "react";

export default function Sidebar({ chats, currentId, open, onNew, onSelect, onDelete, onClear }) {
  const [term, setTerm] = useState("");
  const filtered = term ? chats.filter((c) => c.title.toLowerCase().includes(term.toLowerCase())) : chats;

  return (
    <aside className={`sidebar d-flex flex-column ${open ? "active" : ""}`}>
      <div className="sidebar-header d-flex align-items-center gap-3 mb-4 px-2">
        <i className="bi bi-robot sidebar-logo" />
        <h2 className="mb-0">EduChat</h2>
      </div>

      <button className="btn new-chat-btn rounded-pill d-flex align-items-center justify-content-center gap-2 mb-3" onClick={onNew}>
        <i className="bi bi-chat-left-text" /> New Chat
      </button>

      <div className="search-box d-flex align-items-center gap-2 mb-3">
        <i className="bi bi-search" />
        <input
          type="text"
          className="form-control border-0 shadow-none bg-transparent p-0"
          placeholder="Search conversations..."
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </div>

      <div className="history-label d-flex justify-content-between align-items-center px-2 mb-2">
        Recent
        <span className="clear-history" role="button" onClick={onClear}>Clear all</span>
      </div>

      <div className="history-list flex-grow-1 d-flex flex-column gap-1">
        {filtered.map((chat) => (
          <div
            key={chat.id}
            className={`history-item d-flex align-items-center gap-3 ${chat.id === currentId ? "active" : ""}`}
            onClick={() => onSelect(chat.id)}
          >
            <i className="bi bi-chat-dots history-icon" />
            <div className="history-info d-flex flex-column flex-grow-1">
              <span className="history-text">{chat.title}</span>
              <span className="history-time">{chat.time}</span>
            </div>
            <button
              className="delete-history btn p-0"
              aria-label="Delete conversation"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(chat.id);
              }}
            >
              <i className="bi bi-x-lg" />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
