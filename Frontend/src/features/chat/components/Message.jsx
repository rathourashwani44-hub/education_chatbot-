import BotIcon from "./BotIcon";
import { formatBotResponse } from "../utils/formatBotResponse";

export default function Message({ role, text, image, loading, error }) {
  const isUser = role === "user";

  return (
    <div className={`message d-flex align-items-start gap-3 ${isUser ? "user-message" : "bot-message"}`}>
      <div className="avatar d-flex align-items-center justify-content-center flex-shrink-0">
        {isUser ? <i className="bi bi-person-fill" /> : <BotIcon />}
      </div>

      <div className="message-content d-flex flex-column gap-2">
        <div className="message-text" style={error ? { color: "#ff4d4d" } : undefined}>
          {loading ? (
            <div className="thinking-indicator d-flex gap-2">
              <span className="dot" />
              <span className="dot" />
              <span className="dot" />
            </div>
          ) : isUser ? (
            text || "\u00A0"
          ) : error ? (
            error
          ) : (
            <span dangerouslySetInnerHTML={{ __html: formatBotResponse(text) }} />
          )}
        </div>
        {image && <img src={image} className="attachment" alt="upload" />}
      </div>
    </div>
  );
}
