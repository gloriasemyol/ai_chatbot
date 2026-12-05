import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Users, MessageSquare, MessagesSquare, ThumbsUp, ThumbsDown, ArrowLeft } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/stats").then((r) => setStats(r.data)).catch(() => setError("Could not load stats"));
  }, []);

  if (user?.role !== "admin") return <Navigate to="/" replace />;

  const cards = stats && [
    ["Users", stats.users, Users],
    ["Chats", stats.conversations, MessageSquare],
    ["Messages", stats.messages, MessagesSquare],
    ["👍 Liked", stats.liked, ThumbsUp],
    ["👎 Disliked", stats.disliked, ThumbsDown],
  ];
  const max = stats ? Math.max(1, ...stats.daily.map((d) => d.count)) : 1;

  return (
    <div className="min-h-screen bg-canvas p-6">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="bg-linear-to-r from-accent to-accent2 bg-clip-text text-3xl font-extrabold text-transparent">Admin Dashboard</h1>
          <Link to="/" className="flex items-center gap-1 text-sm text-muted hover:text-main"><ArrowLeft size={16} /> Back to chat</Link>
        </div>

        {error && <p className="text-red-400">{error}</p>}
        {!stats && !error && <p className="text-muted">Loading...</p>}

        {stats && (
          <>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
              {cards.map(([label, value, Icon]) => (
                <div key={label} className="rounded-2xl border border-line bg-surface p-4">
                  <Icon size={18} className="text-accent" />
                  <p className="mt-2 text-2xl font-bold">{value}</p>
                  <p className="text-xs text-muted">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <h2 className="mb-4 font-semibold">Messages sent (last 7 days)</h2>
              {stats.daily.length === 0 && <p className="text-sm text-muted">No activity yet</p>}
              <div className="flex h-40 items-end gap-3">
                {stats.daily.map((d) => (
                  <div key={d._id} className="flex flex-1 flex-col items-center gap-1">
                    <span className="text-xs text-muted">{d.count}</span>
                    <div className="w-full rounded-t-lg bg-linear-to-t from-accent to-accent2" style={{ height: `${(d.count / max) * 100}%` }} />
                    <span className="text-[10px] text-muted">{d._id.slice(5)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-line bg-surface p-5">
              <h2 className="mb-3 font-semibold">Newest users</h2>
              {stats.recentUsers.map((u) => (
                <div key={u._id} className="flex justify-between border-t border-line py-2 text-sm first:border-0">
                  <span>{u.name}</span>
                  <span className="text-muted">{u.email}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}