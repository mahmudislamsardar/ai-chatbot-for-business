import React from "react";
import "./Sidebar.css";

const SUGGESTIONS = [
  "Summarize our Q2 performance",
  "Draft a client follow-up email",
  "Help me prepare for a board meeting",
  "Analyze competitor positioning",
  "Create a project status update",
];

export default function Sidebar({ onSuggestion, onClear, messageCount }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__logo">
          <span className="sidebar__logo-mark">A</span>
        </div>
        <div>
          <div className="sidebar__brand-name">Apex AI</div>
          <div className="sidebar__brand-sub">Business Assistant</div>
        </div>
      </div>

      <div className="sidebar__section">
        <div className="sidebar__label">Quick Actions</div>
        <ul className="sidebar__suggestions">
          {SUGGESTIONS.map((s) => (
            <li key={s}>
              <button className="sidebar__suggestion" onClick={() => onSuggestion(s)}>
                <span className="sidebar__suggestion-icon">→</span>
                {s}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar__footer">
        {messageCount > 0 && (
          <button className="sidebar__clear" onClick={onClear}>
            Clear conversation
          </button>
        )}
        <div className="sidebar__status">
          <span className="sidebar__dot" />
          AI Online
        </div>
      </div>
    </aside>
  );
}
