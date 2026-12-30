"use client";

import { useEffect, useRef, useState } from "react";
import { Badge, Button, Spinner } from "@/components/ui";
import { fetchAiConversation, sendAiChatMessage } from "@/lib/apiClient";

const MODES = [
  { id: "beginner", label: "Beginner" },
  { id: "detailed", label: "Detailed Medical" },
  { id: "physiotherapy", label: "Physiotherapy" },
  { id: "exam_prep", label: "Exam Prep" },
];

const LEVELS = [
  { id: "beginner", label: "1st Year / Intro" },
  { id: "intermediate", label: "BPT / Medical" },
  { id: "advanced", label: "Clinical / Final Year" },
];

function getOrCreateSessionId() {
  if (typeof window === "undefined") return "default-session";
  const key = "anatomix_ai_session_id";
  let existing = window.localStorage.getItem(key);
  if (!existing) {
    existing = `sess-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    window.localStorage.setItem(key, existing);
  }
  return existing;
}

export function AiTutorPanel({
  structureId = null,
  structureName = "",
  bodySystem = "",
  anatomicalRegion = "",
  compact = false,
}) {
  const [sessionId] = useState(getOrCreateSessionId);
  const [mode, setMode] = useState("beginner");
  const [learningLevel, setLearningLevel] = useState("intermediate");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const listEndRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetchAiConversation(sessionId)
      .then((res) => {
        if (active && Array.isArray(res.messages)) {
          setMessages(res.messages);
        }
      })
      .catch(() => {
        // Initial history fetch is best-effort if backend is offline.
      });
    return () => {
      active = false;
    };
  }, [sessionId]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const submitPrompt = async ({ text, action = "chat" }) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError("");
    setLoading(true);
    const optimisticUser = {
      role: "user",
      content: trimmed,
      mode,
      action,
      structureId,
    };
    setMessages((prev) => [...prev, optimisticUser]);
    if (action === "chat") setInput("");

    try {
      const response = await sendAiChatMessage({
        sessionId,
        message: trimmed,
        structureId: structureId || null,
        mode,
        learningLevel,
        action,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.reply,
          mode,
          action,
          structureId,
        },
      ]);
    } catch (err) {
      setError(
        err.message ||
          "Unable to reach AI Tutor. Ensure backend is running and GEMINI_API_KEY is configured."
      );
    } finally {
      setLoading(false);
    }
  };

  const targetLabel = structureName || "selected anatomy topic";

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary/95">
      {/* Header & Controls */}
      <div className="border-b border-border-subtle p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">Gemini AI Tutor</Badge>
            {structureName && <Badge variant="accent">{structureName}</Badge>}
          </div>
          {anatomicalRegion && (
            <span className="font-mono text-[11px] text-text-secondary">
              {bodySystem ? `${bodySystem} · ` : ""}
              {anatomicalRegion}
            </span>
          )}
        </div>

        {/* Mode & Level Selectors */}
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div>
            <label htmlFor="ai-mode" className="sr-only">
              Explanation Mode
            </label>
            <select
              id="ai-mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
              className="h-9 w-full rounded-lg border border-border-subtle bg-bg-primary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  Mode: {m.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ai-level" className="sr-only">
              Student Level
            </label>
            <select
              id="ai-level"
              value={learningLevel}
              onChange={(e) => setLearningLevel(e.target.value)}
              className="h-9 w-full rounded-lg border border-border-subtle bg-bg-primary px-2.5 text-xs text-text-primary focus:border-accent focus:outline-none"
            >
              {LEVELS.map((l) => (
                <option key={l.id} value={l.id}>
                  Level: {l.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant="outline"
            disabled={loading}
            onClick={() =>
              submitPrompt({
                text: `Explain ${targetLabel} in ${mode} mode.`,
                action: "explain",
              })
            }
          >
            Explain
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={loading}
            onClick={() =>
              submitPrompt({
                text: `Generate practice questions for ${targetLabel}.`,
                action: "practice_questions",
              })
            }
          >
            Practice Qs
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={loading}
            onClick={() =>
              submitPrompt({
                text: `Generate high-yield revision notes for ${targetLabel}.`,
                action: "revision_notes",
              })
            }
          >
            Revision Notes
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div
        className={`flex-1 space-y-3 overflow-y-auto p-4 ${
          compact ? "min-h-[220px]" : "min-h-[340px]"
        }`}
      >
        {messages.length === 0 && (
          <div className="rounded-xl border border-border-subtle bg-bg-primary/60 p-4 text-xs leading-relaxed text-text-secondary">
            Ask a question about{" "}
            <span className="font-medium text-text-primary">
              {structureName || "human anatomy"}
            </span>{" "}
            or use the quick buttons above for explanations, practice questions, or
            revision notes.
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={`${msg.role}-${idx}`}
            className={`rounded-xl px-3.5 py-3 text-sm leading-relaxed ${
              msg.role === "user"
                ? "ml-6 border border-accent/25 bg-accent/10 text-text-primary"
                : "mr-4 border border-border-subtle bg-bg-primary/80 text-text-secondary whitespace-pre-wrap"
            }`}
          >
            <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              {msg.role === "user" ? "You" : `AnatomiX AI (${msg.mode || "tutor"})`}
            </p>
            <div className="text-text-primary">{msg.content}</div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2.5 rounded-xl border border-border-subtle bg-bg-primary/70 px-3.5 py-3 text-xs text-text-secondary">
            <Spinner size="sm" />
            <span>Synthesizing educational explanation...</span>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-danger/30 bg-danger/10 px-3.5 py-2.5 text-xs text-danger">
            {error}
          </div>
        )}

        <div ref={listEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitPrompt({ text: input, action: "chat" });
        }}
        className="border-t border-border-subtle p-3"
      >
        <div className="flex gap-2">
          <label htmlFor="ai-tutor-input" className="sr-only">
            Ask the AI Anatomy Tutor
          </label>
          <input
            id="ai-tutor-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              structureName
                ? `Ask about ${structureName}...`
                : "Ask an anatomy or physiotherapy question..."
            }
            className="h-10 flex-1 rounded-xl border border-border-subtle bg-bg-primary px-3.5 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-accent focus:outline-none"
          />
          <Button type="submit" size="sm" disabled={loading || !input.trim()}>
            Send
          </Button>
        </div>
        <p className="mt-2 text-[11px] text-text-secondary">
          Educational reference only — verify with standard textbooks; not for medical diagnosis.
        </p>
      </form>
    </div>
  );
}
