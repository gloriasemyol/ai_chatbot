import { useState } from "react";
import { X, Moon, Sun } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function SettingsModal({ onClose }) {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user.preferences.chatbotName);
  const [theme, setTheme] = useState(user.preferences.theme);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async () => {
    setSaving(true);
    setError("");
    try {
      const { data } = await api.put("/user/preferences", { chatbotName: name, theme });
      setUser(data.user);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl border border-line bg-surface p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">Settings</h2>
          <button onClick={onClose} className="text-muted hover:text-main"><X size={20} /></button>
        </div>

        <label className="text-sm font-medium text-muted">Chatbot name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          className="mt-1 mb-5 w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm outline-none focus:border-accent"
        />

        <label className="text-sm font-medium text-muted">Theme</label>
        <div className="mt-1 mb-5 grid grid-cols-2 gap-2">
          {[["dark", Moon, "Dark"], ["light", Sun, "Light"]].map(([value, Icon, label]) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition ${
                theme === value ? "border-accent bg-accent/15" : "border-line text-muted"
              }`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>

        {error && <p className="mb-3 text-sm text-red-400">{error}</p>}

        <button
          onClick={save}
          disabled={saving}
          className="w-full rounded-xl bg-linear-to-r from-accent to-accent2 py-3 font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </div>
  );
}