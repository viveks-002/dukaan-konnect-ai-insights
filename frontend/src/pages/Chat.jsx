import { useEffect, useRef, useState } from "react";
import { sendMessage } from "../services/api.js";

const SERVICES = ["Electrician", "Plumber", "Home Cleaning", "Carpenter"];

export default function Chat() {
  const [name, setName] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [text, setText] = useState("");
  const [chat, setChat] = useState(null);
  const [pending, setPending] = useState("");
  const [error, setError] = useState("");
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    box.scrollTop = box.scrollHeight;
  }, [chat, pending]);

  async function handleSend(e) {
    e.preventDefault();
    const message = text.trim();
    if (!message || pending) return;
    if (!name.trim()) return setError("Please enter your name first.");
    setError("");
    setText("");
    setPending(message);
    try {
      setChat(await sendMessage({ conversationId: chat?._id, customerName: name, service, message }));
    } catch {
      setText(message);
      setError("Message not sent. Press Send again.");
    } finally {
      setPending("");
    }
  }

  return (
    <div className="chat">
      <div className="chat-head">
        <h2>DukaanKonnect Help</h2>
        <p>Tell us the job, we'll connect you with the right professional.</p>
      </div>

      <div className="chat-setup">
        <input placeholder="Your name" value={name} disabled={!!chat} onChange={(e) => setName(e.target.value)} />
        <div className="chips">
          {SERVICES.map((s) => (
            <button type="button" key={s} disabled={!!chat}
              className={s === service ? "chip on" : "chip"} onClick={() => setService(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="messages" ref={boxRef}>
        {!chat && !pending && <p className="empty">Describe your problem, e.g. "My kitchen tap is leaking".</p>}
        {chat?.messages.map((m) => (
          <p key={m._id} className={`bubble ${m.sender}`}>{m.text.replaceAll("**", "")}</p>
        ))}
        {pending && (
          <>
            <p className="bubble customer">{pending}</p>
            <p className="bubble assistant">Typing...</p>
          </>
        )}
      </div>

      {error && <p className="error">{error}</p>}
      <form className="composer" onSubmit={handleSend}>
        <input placeholder="Type a message" value={text} maxLength={500} onChange={(e) => setText(e.target.value)} />
        <button disabled={!!pending}>Send</button>
      </form>
    </div>
  );
}