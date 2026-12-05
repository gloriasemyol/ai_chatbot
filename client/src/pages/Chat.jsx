import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import useChat from "../hooks/useChat";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import SettingsModal from "../components/SettingsModal";

const CATEGORIES = [
  ["casual", "😊 Casual"],
  ["professional", "💼 Professional"],
  ["creative", "🎨 Creative"],
];

export default function Chat() {
  const { user, logout } = useAuth();
  const chat = useChat();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [category, setCategory] = useState("casual");

  const botName = user?.preferences?.chatbotName || "Nova";
  const theme = user?.preferences?.theme || "dark";

  // Apply the saved theme to the whole page
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    return () => { document.documentElement.dataset.theme = "dark"; };
  }, [theme]);

  const activeConversation = chat.conversations.find((c) => c._id === chat.activeId);
  const shownCategory = activeConversation?.category || category;
  const isNewChat = !chat.activeId && chat.messages.length === 0;

  return (
    <div className="flex h-dvh bg-canvas">
      <Sidebar
        conversations={chat.conversations}
        historyLoading={chat.historyLoading}
        activeId={chat.activeId}
        onSelect={(id) => { chat.openConversation(id); setSidebarOpen(false); }}
        onNew={() => { chat.newChat(); setSidebarOpen(false); }}
        onDelete={chat.removeConversation}
        user={user}
        onLogout={logout}
        onOpenSettings={() => setSettingsOpen(true)}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-line bg-surface/70 px-4 py-3 backdrop-blur">
          <button onClick={() => setSidebarOpen(true)} className="text-muted md:hidden"><Menu size={22} /></button>
          <div className="flex-1">
            <p className="font-semibold">{botName}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-green-400" /> Online
            </p>
          </div>

          {/* Category can only be chosen before the first message */}
          <div className="flex gap-1 rounded-xl border border-line bg-canvas p-1">
            {CATEGORIES.map(([value, label]) => (
              <button
                key={value}
                disabled={!isNewChat}
                onClick={() => setCategory(value)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition disabled:cursor-default ${
                  shownCategory === value ? "bg-linear-to-r from-accent to-accent2 text-white" : "text-muted"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        <ChatWindow
          messages={chat.messages}
          loading={chat.loading}
          onSuggestion={(t) => chat.send(t, category)}
          onRate={chat.rate}
        />
        <ChatInput onSend={(t) => chat.send(t, category)} disabled={chat.loading} />
      </main>

      {settingsOpen && <SettingsModal onClose={() => setSettingsOpen(false)} />}
    </div>
  );
}