import { useState } from "react";
import classes from "./AgentPanel.module.css";

type Message = {
  id: number;
  from: "agent" | "user";
  text: string;
};

const quickPrompts = [
  "Show me featured projects",
  "What are Shahar's main skills?",
  "How can I contact Shahar?",
];

const getAgentReply = (prompt: string): string => {
  const normalizedPrompt = prompt.toLowerCase();

  if (normalizedPrompt.includes("project")) {
    return "Start with Gadish Suite, the poker hand evaluator, and this VSCode portfolio. They show product UI, systems thinking, and React/TypeScript work.";
  }

  if (normalizedPrompt.includes("skill") || normalizedPrompt.includes("stack")) {
    return "Shahar works across React, TypeScript, Node, Python, databases, and backend frameworks. The portfolio section gives the best proof through shipped projects.";
  }

  if (normalizedPrompt.includes("contact") || normalizedPrompt.includes("email")) {
    return "You can reach Shahar by email at shahar@usa.com, through LinkedIn, or by opening the terminal contact panel at the bottom of the page.";
  }

  return "I can help you scan Shahar's portfolio. Try asking about projects, skills, or contact options.";
};

const AgentPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      from: "agent",
      text: "Hi, I am Shahar's local portfolio agent. Ask me where to start.",
    },
  ]);

  const startNewChat = () => {
    setMessages([
      {
        id: Date.now(),
        from: "agent",
        text: "New chat ready. Ask me about projects, skills, or contact details.",
      },
    ]);
    setPrompt("");
  };

  const sendPrompt = (value: string) => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: Date.now(), from: "user", text: trimmedValue },
      { id: Date.now() + 1, from: "agent", text: getAgentReply(trimmedValue) },
    ]);
    setPrompt("");
  };

  return (
    <>
      <button
        className={`${classes.launcher} ${isOpen ? classes.launcherOpen : ""}`}
        style={{ display: isOpen ? "none" : "block" }}
        
        type="button"
        aria-label={isOpen ? "Close agent panel" : "Open agent panel"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((currentState) => !currentState)}
      >
        <i className="bx bx-bot"></i>
      </button>

      <aside className={`${classes.panel} ${isOpen ? classes.open : ""}`} aria-hidden={!isOpen}>
        <div className={classes.header}>
          <button type="button" className={classes.newChat} onClick={startNewChat}>
            New Chat
          </button>

          <div className={classes.headerActions}>
            <button type="button" aria-label="New prompt" onClick={startNewChat}>
              <i className="bx bx-plus"></i>
            </button>
            <button type="button" aria-label="History" onClick={() => sendPrompt("History")}>
              <i className="bx bx-history"></i>
            </button>
            <button type="button" aria-label="Close agent" onClick={() => setIsOpen(false)}>
              <i className="bx bx-x"></i>
            </button>
          </div>
        </div>

        <form
          className={classes.promptBox}
          onSubmit={(event) => {
            event.preventDefault();
            sendPrompt(prompt);
          }}
        >
          <input
            aria-label="Ask the portfolio agent"
            placeholder="Plan, @ for context, / for commands"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
          />
          <button type="submit">Ask</button>
        </form>

        <div className={classes.runtime}>
          <span className={classes.deviceIcon}>
            <i className="bx bx-laptop"></i>
          </span>
          <span>Local</span>
          <i className="bx bx-chevron-down"></i>
        </div>

        <div className={classes.quickActions} aria-label="Agent quick prompts">
          {quickPrompts.map((quickPrompt) => (
            <button type="button" key={quickPrompt} onClick={() => sendPrompt(quickPrompt)}>
              {quickPrompt}
            </button>
          ))}
        </div>

        <div className={classes.thread}>
          {messages.map((message) => (
            <div
              key={message.id}
              className={`${classes.message} ${message.from === "user" ? classes.userMessage : ""}`}
            >
              <span>{message.from === "agent" ? "Agent" : "you"}</span>
              <p>{message.text}</p>
            </div>
          ))}
        </div>
      </aside>

      <button
        type="button"
        aria-label="Close agent overlay"
        className={`${classes.backdrop} ${isOpen ? classes.backdropOpen : ""}`}
        onClick={() => setIsOpen(false)}
      />
    </>
  );
};

export default AgentPanel;
