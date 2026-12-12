import { useEffect, useRef, useState } from "react";
import data from "@emoji-mart/data";
import Picker from "@emoji-mart/react";
import { prepareImage } from "../utils/prepareImage";

export default function ChatFooter({ onSend }) {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null); // { data, mime_type, preview }
  const [showPicker, setShowPicker] = useState(false);
  const [imageError, setImageError] = useState("");
  const [sending, setSending] = useState(false);
  const inputRef = useRef(null);
  const fileRef = useRef(null);
  const wrapRef = useRef(null);


  useEffect(() => {
    const close = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowPicker(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  // auto-grow textarea
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [text]);

  const submit = (e) => {
    e?.preventDefault();
    const trimmed = text.trim();
    if ((!trimmed && !file) || sending) return;
    onSend(trimmed, file && { data: file.data, mime_type: file.mime_type }, file?.preview);
    setText("");
    setFile(null);
  };

  const handleFile = async (e) => {
    const picked = e.target.files[0];
    e.target.value = "";
    if (!picked) return;
    setImageError("");
    setSending(true);
    try {
      const { dataUrl, data: base64, mime_type } = await prepareImage(picked);
      setFile({ data: base64, mime_type, preview: dataUrl });
    } catch (err) {
      setImageError(err.message);
    } finally {
      setSending(false);
    }
  };

  const addEmoji = (emoji) => {
    const el = inputRef.current;
    const start = el.selectionStart ?? text.length;
    const end = el.selectionEnd ?? text.length;
    setText(text.slice(0, start) + emoji.native + text.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = el.selectionEnd = start + emoji.native.length;
    });
  };

  return (
    <div className="chat-footer" ref={wrapRef}>
      <form className="chat-form d-flex align-items-center" onSubmit={submit}>
        <textarea
          ref={inputRef}
          className="message-input form-control border-0 shadow-none bg-transparent"
          placeholder="Message AI..."
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) submit(e);
          }}
        />

        <div className="chat-controls d-flex align-items-center gap-1">
          <button type="button" className="ctrl-btn" aria-label="Emoji" onClick={() => setShowPicker((v) => !v)}>
            <i className="bi bi-emoji-smile" />
          </button>

          <div className="file-upload-wrapper">
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleFile} />
            {sending ? (
              <span className="ctrl-btn" aria-live="polite"><span className="spinner-border spinner-border-sm" /></span>
            ) : file ? (
              <>
                <img src={file.preview} alt="preview" />
                <button type="button" className="ctrl-btn cancel-btn" aria-label="Remove image" onClick={() => setFile(null)}>
                  <i className="bi bi-x-lg" />
                </button>
              </>
            ) : (
              <button type="button" className="ctrl-btn" aria-label="Attach image" onClick={() => fileRef.current.click()}>
                <i className="bi bi-paperclip" />
              </button>
            )}
          </div>

          <button type="submit" className="ctrl-btn send-btn" aria-label="Send">
            <i className="bi bi-arrow-up" />
          </button>
        </div>
      </form>

      {imageError && (
        <div className="small text-danger px-3 pb-2" role="alert">{imageError}</div>
      )}

      {showPicker && (
        <div className="emoji-picker-wrap">
          <Picker data={data} onEmojiSelect={addEmoji} />
        </div>
      )}
    </div>
  );
}
