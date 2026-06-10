import React from "react";
import { formatTime, formatMessage } from "../utils/format";
import "./ChatMessage.css";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`msg ${isUser ? "msg--user" : "msg--ai"}`}>
      <div className="msg__avatar">
        {isUser ? "Y" : "A"}
      </div>
      <div className="msg__body">
        <div className="msg__meta">
          <span className="msg__name">{isUser ? "You" : "Apex AI"}</span>
          <span className="msg__time">{formatTime(message.ts)}</span>
        </div>
        {isUser ? (
          <div className="msg__text">{message.content}</div>
        ) : (
          <div
            className="msg__text msg__text--ai"
            dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
          />
        )}
      </div>
    </div>
  );
}
