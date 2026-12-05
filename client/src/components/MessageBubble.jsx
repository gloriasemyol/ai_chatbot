import ReactMarkdown from "react-markdown";
import { Bot, User, ThumbsUp, ThumbsDown } from "lucide-react";

// onRate is optional: the 👍👎 buttons appear on Day 9 when we pass it in
export default function MessageBubble({ message, onRate }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
          isUser ? "border border-line bg-surface text-main" : "bg-linear-to-br from-accent to-accent2 text-white"
        }`}
      >
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>

      <div className="max-w-[80%]">
        <div
          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
            isUser
              ? "rounded-tr-sm bg-linear-to-br from-accent to-accent2 text-white"
              : "rounded-tl-sm border border-line bg-surface text-main"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="md">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && onRate && message._id && (
          <div className="mt-1.5 flex gap-1 text-muted">
            <button
              onClick={() => onRate(message._id, message.rating === 1 ? 0 : 1)}
              className={`rounded-lg p-1.5 transition hover:bg-surface ${message.rating === 1 ? "text-accent" : ""}`}
            >
              <ThumbsUp size={14} />
            </button>
            <button
              onClick={() => onRate(message._id, message.rating === -1 ? 0 : -1)}
              className={`rounded-lg p-1.5 transition hover:bg-surface ${message.rating === -1 ? "text-accent2" : ""}`}
            >
              <ThumbsDown size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}