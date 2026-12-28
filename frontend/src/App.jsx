import "./App.css";
import { useState } from "react";import ChatHeader from "./components/ChatHeader";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import sendChatMessage from "./services/chatService";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const question = message.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: question }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const reply = await sendChatMessage(question);

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: reply }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Error: " + error.message }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <main className="chat-container">

        <ChatHeader />

        <section className="chat-messages">
          {messages.length === 0 && (
            <h3 className="welcome-message">
              Hello! Ask me any study question.
            </h3>
          )}

          {messages.map((item, index) => (
            <ChatMessage key={index} item={item} />
          ))}

          {loading && (
            <p className="loading-message">
              SmartStudy AI is thinking...
            </p>
          )}
        </section>

        <ChatInput
          message={message}
          setMessage={setMessage}
          onSend={handleSend}
          loading={loading}
        />

      </main>
    </div>
  );
}

export default App;
