import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sparkles, Mail, Lock, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Field({ icon: Icon, ...props }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-canvas px-4 py-3 focus-within:border-accent">
      <Icon size={18} className="text-muted" />
      <input {...props} required className="w-full bg-transparent text-sm text-main outline-none placeholder:text-muted" />
    </div>
  );
}

export default function Auth({ mode }) {
  const isLogin = mode === "login";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-canvas px-4">
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-accent2/30 blur-3xl" />

      <form onSubmit={handleSubmit} className="relative w-full max-w-md space-y-4 rounded-3xl border border-line bg-surface/80 p-8 shadow-2xl shadow-accent/10 backdrop-blur">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent2 text-white">
            <Sparkles size={26} />
          </div>
          <h1 className="bg-linear-to-r from-accent to-accent2 bg-clip-text text-3xl font-extrabold text-transparent">ai_chatbot</h1>
          <p className="mt-1 text-sm text-muted">{isLogin ? "Welcome back! Log in to continue" : "Create your account"}</p>
        </div>

        {!isLogin && <Field icon={User} name="name" placeholder="Your name" value={form.name} onChange={handleChange} />}
        <Field icon={Mail} type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <Field icon={Lock} type="password" name="password" placeholder="Password (min 6 characters)" value={form.password} onChange={handleChange} />

        {error && <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-400">{error}</p>}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-linear-to-r from-accent to-accent2 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {loading ? "Please wait..." : isLogin ? "Log in" : "Sign up"}
        </button>

        <p className="text-center text-sm text-muted">
          {isLogin ? "New here? " : "Already have an account? "}
          <Link to={isLogin ? "/register" : "/login"} className="font-semibold text-accent hover:underline">
            {isLogin ? "Sign up" : "Log in"}
          </Link>
        </p>
      </form>
    </div>
  );
}