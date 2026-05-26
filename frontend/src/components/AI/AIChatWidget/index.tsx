"use client";

import { useState } from "react";
import { apiClient } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, X } from "lucide-react";

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; text: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!query.trim()) return;

    const userMessage = { role: "user" as const, text: query };
    setMessages((prev) => [...prev, userMessage]);
    setQuery("");
    setLoading(true);

    try {
      const res = await apiClient.post("/api/ai/ask", {
        query: userMessage.text,
      });

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: res.data.answer },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "⚠️ AI unavailable. Try again." },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[999] 
        bg-gradient-to-tr from-blue-600 to-cyan-500 
        text-white p-4 rounded-full shadow-xl 
        hover:shadow-2xl transition"
      >
        <Bot size={22} />
      </motion.button>

      {/* Chat Box */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="fixed bottom-12 right-6 z-[999] w-[360px] h-[500px]
            backdrop-blur-xl bg-white/70 dark:bg-[#0f172a]/80
            border border-white/20 dark:border-white/10
            rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.4)]
            flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 
            bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
              <div className="flex items-center gap-2 font-semibold">
                <Bot size={18} /> AI Assistant
              </div>
              <button onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[75%] px-3 py-2 rounded-xl ${
                    msg.role === "user"
                      ? "ml-auto bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-white/10 text-gray-800 dark:text-gray-200"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {loading && (
                <div className="text-xs text-gray-400 animate-pulse">
                  AI is thinking...
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 flex gap-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about jobs, skills..."
                className="flex-1 rounded-lg px-3 py-2 text-sm 
                bg-white/80 dark:bg-[#020617]
                border border-gray-200 dark:border-white/10
                outline-none focus:ring-2 focus:ring-blue-500"
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button
                onClick={sendMessage}
                className="bg-blue-600 text-white px-3 rounded-lg 
                hover:bg-blue-700 transition flex items-center justify-center"
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}