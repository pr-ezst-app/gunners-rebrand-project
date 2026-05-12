import { useEffect, useState, useRef } from "react";
import { apiGetProfile, apiIncrementView, PLATFORM_ICONS, PLATFORM_LABELS, ProfileData } from "@/lib/api";
import Icon from "@/components/ui/icon";

interface Props {
  username: string;
  onHome: () => void;
}

export default function PublicProfile({ username, onHome }: Props) {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const viewedRef = useRef(false);

  useEffect(() => {
    setError("");
    setProfile(null);
    apiGetProfile(username)
      .then((p) => {
        setProfile(p);
        if (!viewedRef.current) {
          viewedRef.current = true;
          apiIncrementView(username);
        }
      })
      .catch(() => setError("Profile not found"));
  }, [username]);

  const getBg = (type: string, value: string) => {
    if (type === "gradient") return value;
    return value;
  };

  if (error) {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#f0f0f0" }}>
        <span className="font-bebas" style={{ fontSize: "5rem", color: "#1a1a1a" }}>404</span>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "#333", marginBottom: "2rem" }}>/{username} doesn't exist</p>
        <button className="bax-btn-outline" onClick={onHome}>Go Home</button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div style={{ background: "#0a0a0a", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: "2px", height: "40px", background: "linear-gradient(to bottom, #e01c1c, transparent)", animation: "scanline 1s linear infinite" }} />
      </div>
    );
  }

  const bgStyle = profile.background_type === "gradient"
    ? { background: profile.background_value }
    : { backgroundColor: profile.background_value };

  return (
    <div style={{ minHeight: "100vh", ...bgStyle, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", padding: "3rem 1.5rem 4rem", position: "relative" }}>
      {/* Back / brand */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, padding: "0.75rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10 }}>
        <button onClick={onHome} style={{ background: "none", border: "none", cursor: "crosshair", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", textTransform: "uppercase", display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <Icon name="ChevronLeft" size={12} color="rgba(255,255,255,0.2)" />
          bax.wtf
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Icon name="Eye" size={12} color="rgba(255,255,255,0.15)" />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "rgba(255,255,255,0.15)" }}>
            {profile.view_count.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Profile card */}
      <div style={{ width: "100%", maxWidth: "420px", marginTop: "2rem", display: "flex", flexDirection: "column", alignItems: "center" }}>

        {/* Avatar */}
        <div style={{ width: "96px", height: "96px", borderRadius: "50%", background: "#111", border: "2px solid rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: "1rem", flexShrink: 0 }}>
          {profile.avatar_url ? (
            <img src={profile.avatar_url} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="User" size={36} color="#333" />
            </div>
          )}
        </div>

        {/* Display name */}
        <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", color: "#fff", letterSpacing: "0.05em", marginBottom: "0.2rem", textAlign: "center" }}>
          {profile.display_name || profile.username}
        </h1>

        {/* Username */}
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "rgba(255,255,255,0.25)", marginBottom: "0.8rem" }}>
          @{profile.username}
        </span>

        {/* Badges */}
        {profile.badges && profile.badges.length > 0 && (
          <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "1rem" }}>
            {profile.badges.map((badge) => (
              <span key={badge} style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#e01c1c", border: "1px solid rgba(224,28,28,0.3)", padding: "0.15rem 0.5rem", background: "rgba(224,28,28,0.07)" }}>
                {badge}
              </span>
            ))}
          </div>
        )}

        {/* Bio */}
        {profile.bio && (
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: "rgba(255,255,255,0.45)", lineHeight: 1.9, textAlign: "center", maxWidth: "320px", marginBottom: "1.5rem" }}>
            {profile.bio}
          </p>
        )}

        {/* Music widget */}
        {profile.music_url && (
          <div
            onClick={() => setPlaying(!playing)}
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              padding: "0.85rem 1.1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.85rem",
              cursor: "crosshair",
              marginBottom: "1.25rem",
              transition: "background 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.07)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.04)")}
          >
            <div style={{ width: "32px", height: "32px", background: "#e01c1c", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon name={playing ? "Pause" : "Play"} size={14} color="#fff" />
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.8rem", color: "#fff", letterSpacing: "0.05em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {profile.music_title || "Track"}
              </div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.55rem", color: "rgba(255,255,255,0.25)", marginTop: "0.1rem" }}>
                {playing ? "▶ playing" : "click to play"}
              </div>
            </div>
            <div style={{ display: "flex", gap: "2px", alignItems: "center" }}>
              {[3,5,4,6,3,5,4].map((h, i) => (
                <div key={i} style={{ width: "2px", background: playing ? "#e01c1c" : "rgba(224,28,28,0.3)", borderRadius: "1px", height: `${h * (playing ? 1 : 0.5)}px`, transition: "height 0.3s", animationDelay: `${i * 0.1}s` }} />
              ))}
            </div>
          </div>
        )}

        {/* Social Links */}
        {profile.links && profile.links.length > 0 && (
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {profile.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  padding: "0.85rem 1.1rem",
                  textDecoration: "none",
                  transition: "background 0.15s, border-color 0.15s",
                  cursor: "crosshair",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                  e.currentTarget.style.borderColor = "rgba(224,28,28,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                }}
              >
                <Icon name={PLATFORM_ICONS[link.platform] || "Link"} size={16} color="rgba(255,255,255,0.4)" />
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.1em", color: "#fff", textTransform: "uppercase" }}>
                  {PLATFORM_LABELS[link.platform] || link.platform}
                </span>
                <Icon name="ArrowUpRight" size={12} color="rgba(255,255,255,0.2)" style={{ marginLeft: "auto" }} />
              </a>
            ))}
          </div>
        )}

        {/* Footer brand */}
        <div style={{ marginTop: "3rem", textAlign: "center" }}>
          <button onClick={onHome} style={{ background: "none", border: "none", cursor: "crosshair" }}>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.1)", letterSpacing: "0.1em" }}>
              BAX.WTF
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
