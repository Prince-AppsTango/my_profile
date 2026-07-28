import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import axios from "axios";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm Prince's virtual assistant. Ask me anything about his projects, skills, or experience!",
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { type: "user", text: userMessage }]);
    setInput("");

    const loadingId = Date.now();
    setMessages((prev) => [
      ...prev,
      { type: "bot", text: "...", isLoading: true, id: loadingId },
    ]);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3001";
      const res = await axios.post(`${apiUrl}/chat`, {
        message: userMessage,
      });

      setMessages((prev) => [
        ...prev.filter((msg) => msg.id !== loadingId),
        { type: "bot", text: res.data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev.filter((msg) => msg.id !== loadingId),
        { type: "bot", text: "Server error. Check backend." },
      ]);
    }
  };

  return (
    <div className="fixed bottom-28 right-6 z-50 flex flex-col items-end md:bottom-24 md:right-8">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="mb-4 flex w-80 max-h-[500px] flex-col overflow-hidden border border-line bg-ink md:w-96"
            role="dialog"
            aria-label="Portfolio assistant"
          >
            <div className="flex items-center justify-between border-b border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center bg-volt text-ink">
                  <Bot size={16} aria-hidden />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-paper">
                    Prince&apos;s AI
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
                    Online · Portfolio assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-mute transition-colors hover:text-paper"
                aria-label="Close assistant"
              >
                <X size={18} />
              </button>
            </div>

            <div className="min-h-[300px] flex-1 space-y-4 overflow-y-auto bg-ink p-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-3 text-sm ${
                      msg.type === "user"
                        ? "bg-volt text-ink"
                        : "border border-line bg-surface text-paper"
                    }`}
                  >
                    {msg.isLoading ? (
                      <span className="font-mono text-mute">…</span>
                    ) : (
                      msg.text.split("\n").map((line, i) => (
                        <p key={i} className={i > 0 ? "mt-1" : ""}>
                          {line}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSend}
              className="flex gap-2 border-t border-line bg-surface p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about skills, projects..."
                aria-label="Message"
                className="flex-1 border border-line bg-ink px-4 py-2 text-sm text-paper focus:border-volt focus:outline-none"
              />
              <button
                type="submit"
                className="bg-volt p-2 text-ink transition-colors hover:bg-volt-dim disabled:opacity-50"
                disabled={!input.trim()}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center justify-center bg-volt p-4 text-ink"
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
      </motion.button>
    </div>
  );
};

export default ChatBot;
