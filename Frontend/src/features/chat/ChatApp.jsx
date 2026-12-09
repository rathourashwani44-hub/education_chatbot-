import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Message from "./components/Message";
import ChatFooter from "./components/ChatFooter";
import BotIcon from "./components/BotIcon";
import { askGemini } from "./utils/gemini";
import UserMenu from "../../components/auth/UserMenu";
import "./chat.css";

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const SUGGESTIONS = [
  { icon: "bi-calculator", text: "Explain derivatives with an example" },
  { icon: "bi-code-slash", text: "Help me understand Python loops" },
  { icon: "bi-journal-text", text: "How do I structure a strong essay?" },
  { icon: "bi-lightbulb", text: "Give me a 4-week study plan for exams" },
];

const newChat = () => ({ id: uid(), title: "New conversation", time: "Just now", messages: [] });
const FIRST_CHAT = newChat();

export default function ChatApp() {
  const [chats, setChats] = useState([FIRST_CHAT]);
  const [currentId, setCurrentId] = useState(FIRST_CHAT.id);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const bodyRef = useRef(null);

  const current = chats.find((c) => c.id === currentId);

  // auto-scroll on new messages / chat switch
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [current?.messages, currentId]);

  const patchChat = (id, fn) => setChats((prev) => prev.map((c) => (c.id === id ? fn(c) : c)));

  const handleNew = () => {
    const chat = newChat();
    setChats((prev) => [chat, ...prev]);
    setCurrentId(chat.id);
    setSidebarOpen(false);
  };

  const handleDelete = (id) => {
    const remaining = chats.filter((c) => c.id !== id);
    if (remaining.length === 0) {
      const chat = newChat();
      setChats([chat]);
      setCurrentId(chat.id);
      return;
    }
    setChats(remaining);
    if (id === currentId) setCurrentId(remaining[0].id);
  };

  const handleClear = () => {
    const chat = newChat();
    setChats([chat]);
    setCurrentId(chat.id);
  };

  const handleSend = async (text, file, preview) => {
    const chatId = currentId;
    const botId = uid();

    patchChat(chatId, (c) => ({
      ...c,
      time: "Just now",
      title:
        c.title === "New conversation" && text
          ? text.slice(0, 30) + (text.length > 30 ? "..." : "")
          : c.title,
      messages: [
        ...c.messages,
        { id: uid(), role: "user", text, image: preview },
        { id: botId, role: "bot", loading: true },
      ],
    }));

    const patchBot = (patch) =>
      patchChat(chatId, (c) => ({
        ...c,
        messages: c.messages.map((m) => (m.id === botId ? { ...m, loading: false, ...patch } : m)),
      }));

    try {
      const reply = await askGemini(text, file);
      patchBot({ text: reply });
    } catch (err) {
      console.error(err);
      patchBot({ error: err.message || "Something went wrong. Please try again." });
    }
  };

  return (
    <div className="educhat-root">
    <div className="app d-flex">
      <Sidebar
        chats={chats}
        currentId={currentId}
        open={sidebarOpen}
        onNew={handleNew}
        onSelect={(id) => {
          setCurrentId(id);
          setSidebarOpen(false);
        }}
        onDelete={handleDelete}
        onClear={handleClear}
      />

      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}

      <main className="main-chat d-flex flex-column flex-grow-1">
        <header className="chat-header d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-2 gap-md-3">
            <button className="btn mobile-menu-btn d-md-none p-0" aria-label="Open menu" onClick={() => setSidebarOpen(true)}>
              <i className="bi bi-list" />
            </button>
            <div className="avatar-ai d-flex align-items-center justify-content-center">
              <BotIcon />
            </div>
            <div className="header-info">
              <h3 className="mb-0 chat-title">AI Companion</h3>
              <span className="d-flex align-items-center gap-1 status-line">
                <i className="bi bi-circle-fill online-dot" /> <span className="status-text">online · ready to help</span>
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 gap-md-3">
            <Link to="/" className="btn btn-dashboard rounded-pill d-flex align-items-center gap-2">
              <i className="bi bi-house-door" /> <span className="btn-text">Home</span>
            </Link>
            <UserMenu tone="light" />
          </div>
        </header>

        <div className="chat-body d-flex flex-column gap-4" ref={bodyRef}>
          {current?.messages.length === 0 && (
            <div className="welcome">
              <div className="message bot-message d-flex align-items-start gap-3">
                <div className="avatar d-flex align-items-center justify-content-center flex-shrink-0">
                  <BotIcon />
                </div>
                <div className="message-content">
                  <div className="message-text">
                    Hey there 👋<br />
                    How can I help you today? Ask a question, paste your work, or send an image.
                  </div>
                </div>
              </div>

              <div className="suggestions" role="list" aria-label="Suggested questions">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.text}
                    type="button"
                    role="listitem"
                    className="suggestion"
                    onClick={() => handleSend(s.text, null, undefined)}
                  >
                    <i className={`bi ${s.icon}`} aria-hidden="true" />
                    <span>{s.text}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {current?.messages.map((m) => (
            <Message key={m.id} {...m} />
          ))}
        </div>

        <ChatFooter onSend={handleSend} />
      </main>
    </div>
    </div>
  );
}
