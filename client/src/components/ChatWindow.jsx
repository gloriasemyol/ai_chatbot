import { useEffect, useRef } from "react";
import { Sparkles, Bot } from "lucide-react";
import MessageBubble from "./MessageBubble";

const SUGGESTIONS = [
  "Explain React hooks simply",
  "Give me 5 project ideas",
  "Help me write a cover letter",
  "Teach me something new",
];

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent2 text-white">
        <Bot size={18} />
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-line bg-surface px-4 py-4">
        {[0, 150, 300].map((d) => (
          <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </div>
  );
}

export default function ChatWindow({ messages, loading, onSuggestion, onRate }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (messages.length === 0 && !loading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent2 text-white shadow-lg shadow-accent/30">
          <Sparkles size={30} />
        </div>
        <h2 className="text-2xl font-bold">How can I help you today?</h2>
        <p className="mt-1 text-sm text-muted">Pick an idea or type your own message</p>
        <div className="mt-6 grid max-w-xl gap-2 sm:grid-cols-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onSuggestion(s)}
              className="rounded-xl border border-line bg-surface px-4 py-3 text-left text-sm transition hover:border-accent hover:shadow-md hover:shadow-accent/10"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-6">
        {messages.map((m, i) => (
          <MessageBubble key={m._id || i} message={m} onRate={onRate} />
        ))}
        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}