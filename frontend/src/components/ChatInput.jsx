function ChatInput({ message, setMessage, onSend, loading }) {
  return (
    <form className="chat-input-form" onSubmit={onSend}>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask your study question..."
      />

      <button type="submit" disabled={loading || !message.trim()}>
        {loading ? "Sending..." : "Send"}
      </button>
    </form>
  );
}

export default ChatInput;
