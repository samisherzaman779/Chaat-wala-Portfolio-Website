"use client";

import { useEffect, useRef } from "react";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, GENERIC_ORDER_MESSAGE } from "@/lib/whatsapp";
import { useUIStore } from "@/store/useUIStore";

const SUGGESTIONS = [
  { q: "What's on the menu today?", label: "Today's menu?" },
  { q: "What are your opening hours?", label: "Opening hours?" },
  { q: "How do I place an order?", label: "How to order?" },
];

export default function ChatWidget() {
  const chatOpen = useUIStore((s) => s.chatOpen);
  const chatOpened = useUIStore((s) => s.chatOpened);
  const chatHistory = useUIStore((s) => s.chatHistory);
  const chatSending = useUIStore((s) => s.chatSending);
  const toggleChat = useUIStore((s) => s.toggleChat);
  const pushChatMessage = useUIStore((s) => s.pushChatMessage);
  const setChatSending = useUIStore((s) => s.setChatSending);

  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // The greeting is shown once the panel is first opened, but — same as the
  // original — it's never added to chatHistory, so it's never sent to the API.
  useEffect(() => {
    if (chatOpen) inputRef.current?.focus();
  }, [chatOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && chatOpen) toggleChat(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [chatOpen, toggleChat]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [chatHistory, chatSending]);

  async function sendMessage(text: string) {
    if (!text.trim() || chatSending) return;

  const nextHistory = [...chatHistory, { role: "user" as const, content: text }];
    pushChatMessage({ role: "user", content: text });
    if (inputRef.current) inputRef.current.value = "";
    setChatSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextHistory }),
      });
      const data = await res.json();

      if (!res.ok) {
        pushChatMessage({ role: "assistant", content: data.error || "Something went wrong. Please try again." });
        return;
      }
      pushChatMessage({ role: "assistant", content: data.reply });
    } catch {
      pushChatMessage({
        role: "assistant",
        content: "Couldn't reach the assistant. Check your connection and try again.",
      });
    } finally {
      setChatSending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <>
      <button
        className="chat-launcher"
        id="chatLauncher"
        aria-haspopup="dialog"
        aria-expanded={chatOpen}
        aria-controls="chatPanel"
        aria-label="Chat with our assistant"
        onClick={() => toggleChat(!chatOpen)}
      >
        <span className="ping" aria-hidden="true" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      <div className={`chat-panel${chatOpen ? " open" : ""}`} id="chatPanel" role="dialog" aria-modal="false" aria-labelledby="chatHeadTitle">
        <div className="chat-head">
          <div className="chat-head-title">
            <span className="avatar" aria-hidden="true" />
            <div>
              <div id="chatHeadTitle">{BUSINESS.name} Assistant</div>
              <div className="chat-head-sub">
                <span className="dot" /> Online
              </div>
            </div>
          </div>
          <button className="chat-close" id="chatCloseBtn" aria-label="Close chat" onClick={() => toggleChat(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="chat-body" id="chatBody" aria-live="polite" ref={bodyRef}>
          {chatOpened && (
            <div className="msg bot">
              Assalam o Alaikum! 👋 I&apos;m the {BUSINESS.name} assistant. Ask me about today&apos;s menu,
              prices, hours, or how to order.
            </div>
          )}
          {chatHistory.map((m, i) => (
            <div className={`msg ${m.role === "user" ? "user" : "bot"}`} key={i}>
              {m.content}
            </div>
          ))}
          {chatSending && (
            <div className="typing-dots" id="typingIndicator">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>

        <div className="chat-suggestions" id="chatSuggestions">
          {SUGGESTIONS.map((s) => (
            <button className="chat-chip" key={s.q} onClick={() => sendMessage(s.q)}>
              {s.label}
            </button>
          ))}
        </div>

        <div className="chat-foot">
          <div className="chat-input-row">
            <input
              type="text"
              id="chatInput"
              placeholder="Ask about the menu, hours, ordering…"
              aria-label="Type your message"
              ref={inputRef}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage((e.target as HTMLInputElement).value);
              }}
            />
            <button
              className="chat-send"
              id="chatSendBtn"
              aria-label="Send message"
              disabled={chatSending}
              onClick={() => sendMessage(inputRef.current?.value ?? "")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
          <a href={buildWhatsAppUrl(GENERIC_ORDER_MESSAGE)} target="_blank" rel="noopener" className="chat-wa-footer" id="chatWaFooter">
            Prefer WhatsApp? Order directly →
          </a>
        </div>
      </div>
    </>
  );
}
