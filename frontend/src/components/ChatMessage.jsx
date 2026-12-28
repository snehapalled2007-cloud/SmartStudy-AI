import ReactMarkdown from "react-markdown";

function ChatMessage({ item }) {
  return (
    <div className={`message ${item.role}-message`}>
      <strong>
        {item.role === "user" ? "You" : "SmartStudy AI"}
      </strong>

      {item.role === "ai" ? (
        <ReactMarkdown>{item.text}</ReactMarkdown>
      ) : (
        <p>{item.text}</p>
      )}
    </div>
  );
}

export default ChatMessage;
