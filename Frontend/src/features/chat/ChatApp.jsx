import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Message from "./components/Message";
import ChatFooter from "./components/ChatFooter";
import BotIcon from "./components/BotIcon";
import UserMenu from "../../components/auth/UserMenu";
import {
  clearAllConversations,
  deleteConversation,
  getMessages,
  listConversations,
  sendMessage,
} from "./utils/chatApi";
import "./chat.css";

const tempId = () => `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const SUGGESTIONS = [
  { icon: "bi-calculator", text: "Explain derivatives with an example" },
  { icon: "bi-code-slash", text: "Help me understand Python loops" },
  { icon: "bi-journal-text", text: "How do I structure a strong essay?" },
  { icon: "bi-lightbulb", text: "Give me a 4-week study plan for exams" },
];

/** Puts a conversation at the top of the list (or updates it in place). */
const upsertConversation = (list, conv) => [conv, ...list.filter((c) => c.id !== conv.id)];

export default function ChatApp() {
  const [conversations, setConversations] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [currentId, setCurrentId] = useState(null); // null = new, unsaved chat
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const bodyRef = useRef(null);
  // Mirrors currentId so async replies know whether the student is still looking at their chat.
  const currentRef = useRef(null);
  // Only the latest history request may update the screen (protects against fast clicking).
  const loadRef = useRef(0);

  useEffect(() => {
    listConversations()
      .then(setConversations)
      .catch((e) => setNotice(e.message))
      .finally(() => setListLoading(false));
  }, []);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const openChat = useCallback(async (id) => {
    setSidebarOpen(false);
    setNotice("");
    currentRef.current = id;
    setCurrentId(id);
    setMessages([]);
    if (!id) {
      setMessagesLoading(false);
      return;
    }
    const token = ++loadRef.current;
    setMessagesLoading(true);
    try {
      const data = await getMessages(id);
      if (token === loadRef.current) setMessages(data);
    } catch (e) {
      if (token === loadRef.current) setNotice(e.message);
    } finally {
      if (token === loadRef.current) setMessagesLoading(false);
    }
  }, []);

  const handleSend = async (text, file, preview) => {
    const sentFrom = currentRef.current; // conversation this message belongs to (null = new)
    const userTempId = tempId();
    const botTempId = tempId();
    const onScreen = () => currentRef.current === sentFrom;

    setNotice("");
    if (onScreen()) {
      setMessages((prev) => [
        ...prev,
        { id: userTempId, role: "user", text, image: preview },
        { id: botTempId, role: "bot", loading: true },
      ]);
    }

    try {
      const { conversation, userMessage, botMessage } = await sendMessage({
        conversationId: sentFrom,
        text,
        file,
      });
      setConversations((prev) => upsertConversation(prev, conversation));

      if (onScreen()) {
        if (sentFrom === null) {
          currentRef.current = conversation.id;
          setCurrentId(conversation.id);
        }
        setMessages((prev) =>
          prev.filter((m) => m.id !== userTempId && m.id !== botTempId).concat(userMessage, botMessage)
        );
      }
    } catch (err) {
      if (onScreen()) {
        setMessages((prev) =>
          prev.map((m) => (m.id === botTempId ? { ...m, loading: false, error: err.message } : m))
        );
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this conversation? This cannot be undone.")) return;
    try {
      await deleteConversation(id);
    } catch (e) {
      setNotice(e.message);
      return;
    }
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (currentRef.current === id) openChat(null);
  };

  const handleClear = async () => {
    if (!window.confirm("Delete ALL your saved conversations? This cannot be undone.")) return;
    try {
      await clearAllConversations();
    } catch (e) {
      setNotice(e.message);
      return;
    }
    setConversations([]);
    openChat(null);
  };

  const showWelcome = !messagesLoading && messages.length === 0;

  return (
    <div className="educhat-root">
      <div className="app d-flex">
        <Sidebar
          chats={conversations}
          currentId={currentId}
          open={sidebarOpen}
          loading={listLoading}
          onNew={() => openChat(null)}
          onSelect={openChat}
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

          {notice && (
            <div className="alert alert-danger py-2 small mx-3 mt-2 mb-0" role="alert">
              {notice}
            </div>
          )}

          <div className="chat-body d-flex flex-column gap-4" ref={bodyRef}>
            {messagesLoading && (
              <div className="text-center py-4">
                <div className="spinner-border" role="status" aria-label="Loading conversation" />
              </div>
            )}

            {showWelcome && (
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
                    <button key={s.text} type="button" role="listitem" className="suggestion" onClick={() => handleSend(s.text, null, undefined)}>
                      <i className={`bi ${s.icon}`} aria-hidden="true" />
                      <span>{s.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!messagesLoading && messages.map((m) => <Message key={m.id} {...m} />)}
          </div>

          <ChatFooter onSend={handleSend} />
        </main>
      </div>
    </div>
  );
}
