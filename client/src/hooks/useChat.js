import { useCallback, useEffect, useState } from "react";
import api from "../services/api";
import socket from "../services/socket";

export default function useChat() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);

  const loadConversations = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setConversations([]);
      setHistoryLoading(false);
      return;
    }

    setHistoryLoading(true);
    try {
      const { data } = await api.get("/conversations");
      setConversations(data.conversations ?? data ?? []);
    } catch {
      /* ignore */
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // Open the live connection only when authenticated and listen for replies
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      if (socket.connected) {
        socket.disconnect();
      }
      return;
    }

    socket.auth = { token };
    socket.connect();

    const onReply = ({ conversation, aiMessage }) => {
      setMessages((prev) => [...prev, aiMessage]);
      if (conversation?._id) {
        setActiveId(conversation._id);
      }
      setLoading(false);
      loadConversations();
    };

    const onError = ({ message }) => {
      setMessages((prev) => [...prev, { role: "assistant", content: `⚠️ ${message}` }]);
      setLoading(false);
    };

    const onConnectError = () => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Live connection failed. Please refresh." },
      ]);
      setLoading(false);
    };

    socket.on("chat:reply", onReply);
    socket.on("chat:error", onError);
    socket.on("connect_error", onConnectError);

    return () => {
      socket.off("chat:reply", onReply);
      socket.off("chat:error", onError);
      socket.off("connect_error", onConnectError);
      socket.disconnect();
    };
  }, [loadConversations]);

  const openConversation = async (id) => {
    setActiveId(id);
    setMessages([]);
    try {
      const { data } = await api.get(`/conversations/${id}`);
      setMessages(data.messages ?? data ?? []);
    } catch {
      setMessages([{ role: "assistant", content: "⚠️ Could not load this chat" }]);
    }
  };

  const newChat = () => {
    setActiveId(null);
    setMessages([]);
  };

  const removeConversation = async (id) => {
    await api.delete(`/conversations/${id}`);
    setConversations((prev) => prev.filter((c) => c._id !== id));
    if (activeId === id) newChat();
  };

  // Send through the live connection instead of axios
  const send = (text, category) => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Please log in first to send messages." },
      ]);
      return;
    }

    if (!socket.connected) {
      socket.auth = { token };
      socket.connect();
    }

    setMessages((prev) => [...prev, { _id: `tmp-${Date.now()}`, role: "user", content: text }]);
    setLoading(true);
    socket.emit("chat:send", { message: text, conversationId: activeId, category });
  };

  const rate = async (messageId, rating) => {
    setMessages((prev) => prev.map((m) => (m._id === messageId ? { ...m, rating } : m)));
    try {
      await api.patch(`/user/messages/${messageId}/rate`, { rating });
    } catch {
      /* ignore */
    }
  };

  return {
    conversations,
    historyLoading,
    activeId,
    messages,
    loading,
    send,
    newChat,
    openConversation,
    removeConversation,
    rate,
  };
}