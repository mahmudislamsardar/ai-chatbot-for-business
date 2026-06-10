import React, { useEffect, useRef, useCallback } from "react";
import { useChat } from "./hooks/useChat";
import Sidebar from "./components/Sidebar";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import TypingIndicator from "./components/TypingIndicator";
import "./App.css";

const WELCOME = {
  id: "welcome",
  role: "assistant",
  content: `Welcome. I'm your dedicated business AI assistant — here to help you move faster on what matters.\n\nI can help with strategic analysis, drafting communications, preparing for meetings, synthesizing data, and much more. How can I support you today?`,
  ts: new Date(),
};

export default function App() {
  const { messages, loading, error, sendMessage, clearChat, ready } = useChat();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleClear = useCallback(() => {
    clearChat();
  }, [clearChat]);

  const allMessages = [WELCOME, ...messages];

  return (
    <div className="app">
      <Sidebar
        onSuggestion={sendMessage}
        onClear={handleClear}
        messageCount={messages.length}
      />

      <main className="chat">
        <header className="chat__header">
          <div className="chat__header-left">
            <h1 className="chat__title">Business Assistant</h1>
            <span className="chat__subtitle">Powered by Claude AI</span>
          </div>
          <div className="chat__header-badge">
            {ready ? "Session Active" : "Connecting…"}
          </div>
        </header>

        <div className="chat__messages">
          {allMessages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {loading && <TypingIndicator />}
          {error && (
            <div className="chat__error">
              ⚠ {error}
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <ChatInput onSend={sendMessage} disabled={loading || !ready} />
      </main>
    </div>
  );
}
