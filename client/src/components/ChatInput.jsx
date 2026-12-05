import { useState } from "react";
import { SendHorizonal } from "lucide-react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  const submit = () => {
    const value = text.trim();
    if (!value || disabled) return;
    onSend(value);
    setText("");
  };

  // Enter sends, Shift+Enter makes a new line
  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="px-4 pt-2 pb-5">
      <div className="mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border border-line bg-surface p-2 shadow-lg shadow-accent/10 focus-within:border-accent">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type your message..."
          className="field-sizing-content max-h-40 flex-1 resize-none bg-transparent px-3 py-2 text-sm text-main outline-none placeholder:text-muted"
        />
        <button
          onClick={submit}
          disabled={disabled || !text.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-accent to-accent2 text-white transition hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
        >
          <SendHorizonal size={18} />
        </button>
      </div>
    </div>
  );
}