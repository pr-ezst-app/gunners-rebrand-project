import { useState } from "react";
import { getSession } from "@/lib/api";
import Icon from "@/components/ui/icon";

interface Props {
  onAuth: (view: "login" | "register") => void;
}

const DEMO_PROFILES = [
  { username: "void_k", bg: "#0d0d14", accent: "#7c3aed", badge: "OG" },
  { username: "ghost99", bg: "#140a0a", accent: "#e01c1c", badge: "PRO" },
  { username: "nxte", bg: "#0a140d", accent: "#16a34a", badge: "NEW" },
];

const FEATURES = [
  { icon: "User", title: "Custom Profile", desc: "Your own page at bax.wtf/username" },
  { icon: "Link", title: "Social Links", desc: "All your links in one brutal place" },
  { icon: "Palette", title: "Custom Background", desc: "Colors, gradients — make it yours" },
  { icon: "Tag", title: "Badges", desc: "OG, PRO, VERIFIED and more" },
  { icon: "Music", title: "Music Player", desc: "Set a track that plays on your page" },
  { icon: "Eye", title: "View Counter", desc: "See who's watching" },
];

export default function Landing({ onAuth }: Props) {
  const session = getSession();

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#f0f0f0" }}>
      {/* Nav */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(10,10,10,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 1.5rem", height: "52px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span className="font-bebas" style={{ fontSize: "1.5rem", color: "#fff" }}>
            BAX<span style={{ color: "#e01c1c" }}>.WTF</span>
          </span>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {session ? (
              <button className="bax-btn" onClick={() => window.location.hash = "#/edit"} style={{ fontSize: "0.75rem", padding: "0.4rem 1.1rem" }}>
                My Profile
              </button>
            ) : (
              <>
                <button className="bax-btn-outline" onClick={() => onAuth("login")} style={{ fontSize: "0.75rem", padding: "0.4rem 1rem" }}>
                  Log In
                </button>
                <button className="bax-btn" onClick={() => onAuth("register")} style={{ fontSize: "0.75rem", padding: "0.4rem 1.1rem" }}>
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "6rem 1.5rem 3rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(224,28,28,0.06) 0%, transparent 70%)" }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.35em", color: "#e01c1c", textTransform: "uppercase", display: "block", marginBottom: "1.5rem" }}>
            Your identity. Your rules.
          </span>

          <h1 className="font-bebas" style={{ fontSize: "clamp(4rem, 14vw, 11rem)", lineHeight: 0.85, color: "#fff", marginBottom: "0.2rem" }}>
            ONE LINK.
          </h1>
          <h1 className="font-bebas" style={{ fontSize: "clamp(4rem, 14vw, 11rem)", lineHeight: 0.85, color: "#e01c1c" }}>
            ALL YOU.
          </h1>

          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.85rem", color: "#555", maxWidth: "380px", margin: "2rem auto", lineHeight: 1.9 }}>
            Create a profile page that actually looks like you — dark, bold, and completely custom.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="bax-btn" onClick={() => onAuth("register")} style={{ fontSize: "0.9rem", padding: "0.75rem 2rem" }}>
              Claim your username
            </button>
            <button className="bax-btn-outline" onClick={() => onAuth("login")} style={{ fontSize: "0.9rem", padding: "0.75rem 2rem" }}>
              Log in
            </button>
          </div>

          {/* Demo profile previews */}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "3.5rem", flexWrap: "wrap" }}>
            {DEMO_PROFILES.map((p) => (
              <div key={p.username} style={{ background: p.bg, border: `1px solid ${p.accent}22`, borderRadius: "2px", padding: "1rem 1.5rem", minWidth: "140px", textAlign: "left" }}>
                <div style={{ width: "32px", height: "32px", background: p.accent, borderRadius: "50%", marginBottom: "0.6rem", opacity: 0.7 }} />
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#fff" }}>@{p.username}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", color: p.accent, marginTop: "0.2rem" }}>{p.badge}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "5rem 1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
        <h2 className="font-bebas" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#fff", marginBottom: "3rem", textAlign: "center" }}>
          EVERYTHING YOU NEED
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1px", background: "#1a1a1a" }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{ background: "#0d0d0d", padding: "1.75rem", display: "flex", gap: "1rem", alignItems: "flex-start", transition: "background 0.15s" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#111")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#0d0d0d")}
            >
              <div style={{ width: "36px", height: "36px", background: "#111", border: "1px solid #1e1e1e", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name={f.icon} size={16} color="#e01c1c" />
              </div>
              <div>
                <div className="font-bebas" style={{ fontSize: "1.2rem", color: "#fff", lineHeight: 1, marginBottom: "0.3rem" }}>{f.title}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", color: "#555", lineHeight: 1.7 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "500px", margin: "0 auto" }}>
          <h2 className="font-bebas" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)", color: "#fff", lineHeight: 0.9, marginBottom: "1.5rem" }}>
            READY TO<br /><span style={{ color: "#e01c1c" }}>TAKE YOUR SPOT?</span>
          </h2>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "#444", marginBottom: "2rem" }}>
            Usernames are first come, first served.
          </p>
          <button className="bax-btn" onClick={() => onAuth("register")} style={{ fontSize: "1rem", padding: "0.85rem 2.5rem" }}>
            Get bax.wtf/yourname
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #111", padding: "1.5rem", textAlign: "center" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#222" }}>
          © 2024 BAX.WTF
        </span>
      </footer>
    </div>
  );
}