import { useState } from "react";
import { apiAuth, saveSession } from "@/lib/api";
import Icon from "@/components/ui/icon";

interface Props {
  view: "login" | "register";
  onClose: () => void;
  onSuccess: () => void;
  onSwitch: (v: "login" | "register") => void;
}

export default function AuthModal({ view, onClose, onSuccess, onSwitch }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      const data: Record<string, string> = { email, password };
      if (view === "register") data.username = username.toLowerCase().replace(/[^a-z0-9_-]/g, "");
      const result = await apiAuth(view, data);
      saveSession(result);
      onSuccess();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    background: "#0d0d0d",
    border: "1px solid #222",
    color: "#f0f0f0",
    fontFamily: "'Space Mono', monospace",
    fontSize: "0.8rem",
    padding: "0.75rem 1rem",
    outline: "none",
    caretColor: "#e01c1c",
    boxSizing: "border-box" as const,
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" }}>
      <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", width: "100%", maxWidth: "400px", margin: "1rem", position: "relative" }}>
        <div style={{ padding: "1.5rem 1.5rem 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="font-bebas" style={{ fontSize: "1.6rem", color: "#fff" }}>
            {view === "register" ? "CLAIM YOUR SPOT" : "WELCOME BACK"}
          </span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "crosshair", color: "#444" }}>
            <Icon name="X" size={18} />
          </button>
        </div>

        <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          {view === "register" && (
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>
                Username
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "#333" }}>bax.wtf/</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                  placeholder="yourname"
                  style={{ ...inputStyle, paddingLeft: "4.8rem" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#222")}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                />
              </div>
            </div>
          )}

          <div>
            <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@somewhere.com"
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#222")}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <div>
            <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={inputStyle}
              onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "#222")}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          {error && (
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "#e01c1c", padding: "0.6rem 0.8rem", background: "rgba(224,28,28,0.08)", border: "1px solid rgba(224,28,28,0.2)" }}>
              {error}
            </div>
          )}

          <button
            className="bax-btn"
            onClick={handleSubmit}
            disabled={loading}
            style={{ width: "100%", textAlign: "center", opacity: loading ? 0.6 : 1 }}
          >
            {loading ? "..." : view === "register" ? "Create Account" : "Log In"}
          </button>

          <div style={{ textAlign: "center", fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#333" }}>
            {view === "register" ? "Already have an account? " : "No account? "}
            <button
              onClick={() => onSwitch(view === "register" ? "login" : "register")}
              style={{ background: "none", border: "none", cursor: "crosshair", color: "#e01c1c", fontFamily: "'Space Mono', monospace", fontSize: "0.65rem" }}
            >
              {view === "register" ? "Log in" : "Sign up"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
