"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown, Send, Zap } from "lucide-react";
import { useAppState } from "@/context/AppStateContext";
import { DirectOutreachCard } from "@/components/messaging/DirectOutreachCard";
import { UserAvatar } from "@/components/visuals/MockVisuals";

export default function MessagingPage() {
  const { outreachThreads, sendOutreachMessage, searchQuery } = useAppState();
  const [selectedId, setSelectedId] = useState<string>(
    outreachThreads[0]?.id ?? ""
  );
  const [replyText, setReplyText] = useState("");
  const [showAllThreads, setShowAllThreads] = useState(false);

  const filteredThreads = outreachThreads.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.recipientName.toLowerCase().includes(q) ||
      t.company.toLowerCase().includes(q)
    );
  });

  // Anti-Overload Cap: 3 recent threads by default + "Show all (N)"
  const displayedThreads = showAllThreads
    ? filteredThreads
    : filteredThreads.slice(0, 3);

  const activeThread =
    outreachThreads.find((t) => t.id === selectedId) ?? outreachThreads[0];

  useEffect(() => {
    if (activeThread?.status === "Draft Ready" && activeThread.messages[0]) {
      setReplyText(activeThread.messages[0].text);
    } else {
      setReplyText("");
    }
  }, [activeThread?.id, activeThread?.status]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT (lg:col-span-4): Clean Vertical Thread List (35%) */}
      <aside className="lg:col-span-4 li-card p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h1
            className="text-lg font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Messaging
          </h1>
          <span className="li-badge px-2.5 py-0.5 text-xs">
            {outreachThreads.length} Threads
          </span>
        </div>

        <div className="space-y-2.5" data-testid="messaging-thread-list">
          {displayedThreads.map((thread) => {
            const active = thread.id === activeThread?.id;
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                data-thread-company={thread.company}
                onClick={() => setSelectedId(thread.id)}
                className="w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer flex items-start gap-3"
                style={{
                  backgroundColor: active
                    ? "var(--bg-surface-subtle)"
                    : "var(--bg-surface)",
                  borderColor: active
                    ? "var(--accent-primary)"
                    : "var(--border-subtle)",
                }}
              >
                <div className="relative shrink-0">
                  <UserAvatar
                    name={thread.recipientName}
                    role={thread.recipientRole}
                    size="sm"
                  />
                  {thread.unread && (
                    <span
                      className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full ring-2 ring-white"
                      style={{ backgroundColor: "var(--accent-primary)" }}
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-sm font-bold truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {thread.recipientName}
                    </span>
                    <span
                      className={`${
                        thread.status === "Draft Ready"
                          ? "li-badge-warning"
                          : "li-badge-success"
                      } px-2 py-0.5 text-xs shrink-0`}
                    >
                      {thread.status === "Draft Ready" ? "Draft" : thread.status}
                    </span>
                  </div>
                  <p
                    className="text-xs font-semibold truncate"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    {thread.company}
                  </p>
                  <p
                    className="text-[13px] truncate"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {lastMsg?.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {filteredThreads.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAllThreads((v) => !v)}
            className="li-btn-secondary h-10 w-full inline-flex items-center justify-center gap-1.5 text-xs cursor-pointer"
          >
            <span>
              {showAllThreads
                ? "Show recent 3"
                : `Show all (${filteredThreads.length})`}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${
                showAllThreads ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </aside>

      {/* RIGHT (lg:col-span-8): Direct Outreach Agent + Airy Conversation Pane (65%) */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <DirectOutreachCard onInMailSent={(id) => setSelectedId(id)} />

        {activeThread && (
          <section
            className="li-card p-6 rounded-2xl flex flex-col gap-5"
            data-testid="messaging-inbox"
          >
            <div
              className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <UserAvatar
                  name={activeThread.recipientName}
                  role={activeThread.recipientRole}
                  size="md"
                />
                <div className="min-w-0">
                  <h2
                    className="text-lg font-semibold leading-snug truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activeThread.recipientName}
                  </h2>
                  <p
                    className="text-sm truncate"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {activeThread.recipientRole} · {activeThread.company}
                  </p>
                </div>
              </div>
              <span className="li-badge-success inline-flex items-center gap-1 px-3 py-1 text-xs shrink-0">
                <Zap className="h-3.5 w-3.5" />
                {activeThread.replyRatePrediction}
              </span>
            </div>

            <div className="space-y-3 max-h-[260px] overflow-y-auto pr-1">
              {activeThread.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === "me" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className="max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed"
                    style={{
                      backgroundColor:
                        m.sender === "me" &&
                        activeThread.status !== "Draft Ready"
                          ? "var(--accent-primary)"
                          : "var(--bg-surface-subtle)",
                      color:
                        m.sender === "me" &&
                        activeThread.status !== "Draft Ready"
                          ? "var(--text-on-accent)"
                          : "var(--text-primary)",
                    }}
                  >
                    {m.text}
                  </div>
                  <span
                    className="mt-1 text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {m.timestamp}
                  </span>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!replyText.trim()) return;
                sendOutreachMessage(activeThread.id, replyText);
                setReplyText("");
              }}
              className="flex items-center gap-3 border-t pt-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write a 1st-degree reply or dispatch draft..."
                className="h-11 flex-1 rounded-full border px-4 text-sm outline-none"
                style={{
                  backgroundColor: "var(--bg-surface-subtle)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              />
              <button
                type="submit"
                className="li-btn-primary h-11 inline-flex items-center gap-2 px-5 text-sm cursor-pointer shrink-0"
              >
                <Send className="h-4 w-4" />
                <span>Send</span>
              </button>
            </form>
          </section>
        )}
      </div>
    </div>
  );
}
