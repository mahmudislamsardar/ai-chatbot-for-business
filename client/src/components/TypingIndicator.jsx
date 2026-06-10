import React from "react";
import "./TypingIndicator.css";

export default function TypingIndicator() {
  return (
    <div className="typing">
      <div className="typing__avatar">A</div>
      <div className="typing__bubble">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
