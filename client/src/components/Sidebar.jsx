import { Plus, MessageSquare, Trash2, LogOut, Settings, X } from "lucide-react";

// onOpenSettings is optional: the settings button shows up on Day 9
export default function Sidebar({
  conversations, historyLoading, activeId, onSelect, onNew, onDelete,
  user, onLogout, onOpenSettings, open, onClose,
}) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={onClose} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-line bg-surface transition-transform duration-300 md:static ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="flex items-center justify-between p-4">
          <span className="bg-linear-to-r from-accent to-accent2 bg-clip-text text-xl font-extrabold text-transparent">ai_chatbot</span>
          <button onClick={onClose} className="text-muted md:hidden"><X size={20} /></button>
        </div>

        <div className="px-4 pb-3">
          <button
            onClick={onNew}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-accent to-accent2 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Plus size={18} /> New chat
          </button>
        </div>

        <div className="flex-1 space-y-1 overflow-y-auto px-3">
          {historyLoading &&
            [1, 2, 3].map((n) => <div key={n} className="h-10 animate-pulse rounded-xl bg-line" />)}

          {!historyLoading && conversations.length === 0 && (
            <p className="px-2 py-4 text-center text-sm text-muted">No chats yet. Say hi! 👋</p>
          )}

          {conversations.map((c) => (
            <div
              key={c._id}
              onClick={() => onSelect(c._id)}
              className={`group flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-sm transition ${
                activeId === c._id ? "bg-accent/15 text-main" : "text-muted hover:bg-canvas"
              }`}
            >
              <MessageSquare size={16} className="shrink-0" />
              <span className="flex-1 truncate">{c.title}</span>
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(c._id); }}
                className="text-muted opacity-0 transition hover:text-red-400 group-hover:opacity-100"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 border-t border-line p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent2 font-bold text-white">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <span className="flex-1 truncate text-sm font-medium">{user?.name}</span>
          {onOpenSettings && (
            <button onClick={onOpenSettings} className="text-muted transition hover:text-main"><Settings size={18} /></button>
          )}
          <button onClick={onLogout} className="text-muted transition hover:text-red-400"><LogOut size={18} /></button>
        </div>
      </aside>
    </>
  );
}