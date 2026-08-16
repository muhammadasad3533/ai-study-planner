"use client";

import { FormEvent, useState } from "react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Create a study plan for my exams",
  "How can I improve my Data Structures?",
  "Help me manage my study time",
  "Explain a difficult topic to me",
];

const aiResponses = [
  "Based on your current progress, I recommend focusing on Mathematics and Data Structures first. Try studying for 60–90 minutes and then take a short break.",
  "A good strategy is to divide your study session into smaller blocks. Focus for 45 minutes, take a 10-minute break, and then continue.",
  "I can help you create a personalized study plan. Tell me your subjects, exam dates, and how many hours you can study each day.",
  "Try active recall instead of only reading your notes. After studying a topic, close your notes and explain the concept in your own words.",
];

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content:
        "Hi! I'm your AI Study Assistant. I can help you create study plans, understand difficult topics, manage your time, and stay on track with your academic goals. What would you like help with today?",
    },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = (message?: string) => {
    const text = (message ?? input).trim();

    if (!text) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: text,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");

    setTimeout(() => {
      const response =
        aiResponses[Math.floor(Math.random() * aiResponses.length)];

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: response,
      };

      setMessages((current) => [...current, assistantMessage]);
    }, 600);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div className="flex min-h-[calc(100vh-8rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-slate-200 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white shadow-sm">
            ✦
          </div>

          <div>
            <h2 className="font-bold text-slate-900">
              AI Study Assistant
            </h2>

            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs text-slate-500">
                Ready to help
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                id: Date.now(),
                role: "assistant",
                content:
                  "Hi! I'm your AI Study Assistant. How can I help you today?",
              },
            ])
          }
          className="rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        >
          New Chat
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`flex max-w-[90%] gap-3 sm:max-w-[75%] ${
                message.role === "user"
                  ? "flex-row-reverse"
                  : ""
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                  message.role === "user"
                    ? "bg-slate-900 text-white"
                    : "bg-indigo-100 text-indigo-600"
                }`}
              >
                {message.role === "user" ? "U" : "✦"}
              </div>

              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "rounded-tr-md bg-indigo-600 text-white"
                    : "rounded-tl-md bg-slate-100 text-slate-700"
                }`}
              >
                {message.content}
              </div>
            </div>
          </div>
        ))}

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="pt-3">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Try asking
            </p>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-xl border border-slate-200 bg-white p-3 text-left text-xs font-medium text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-slate-200 bg-slate-50 p-3 sm:p-4">
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2"
        >
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
              placeholder="Ask your AI study assistant..."
              className="max-h-32 min-h-12 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            disabled={!input.trim()}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Send message"
          >
            ↑
          </button>
        </form>

        <p className="mt-2 text-center text-[10px] text-slate-400">
          AI Study Assistant can make mistakes. Verify important academic information.
        </p>
      </div>
    </div>
  );
}