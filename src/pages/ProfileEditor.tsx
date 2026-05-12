import { useState, useEffect, useRef } from "react";
import { apiGetProfile, apiUpdateProfile, apiUploadAvatar, clearSession, PLATFORM_LABELS, ProfileData } from "@/lib/api";
import Icon from "@/components/ui/icon";

interface Props {
  session: { token: string; user_id: string; username: string };
  onLogout: () => void;
  onViewProfile: () => void;
}

const BADGE_OPTIONS = ["OG", "PRO", "VERIFIED", "CREATOR", "UNDERGROUND", "ELITE", "NEW", "ADMIN"];
const BG_PRESETS = [
  { type: "color", value: "#0a0a0a", label: "Pure Black" },
  { type: "color", value: "#0d0014", label: "Dark Purple" },
  { type: "color", value: "#140a0a", label: "Dark Red" },
  { type: "color", value: "#0a140d", label: "Dark Green" },
  { type: "color", value: "#0a0d14", label: "Dark Blue" },
  { type: "gradient", value: "linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 100%)", label: "Void" },
  { type: "gradient", value: "linear-gradient(135deg, #0a0a0a 0%, #1a0000 100%)", label: "Blood" },
  { type: "gradient", value: "linear-gradient(135deg, #000005 0%, #0a001a 100%)", label: "Deep Space" },
];
const PLATFORMS = Object.keys(PLATFORM_LABELS);

const inputStyle = {
  width: "100%",
  background: "#0d0d0d",
  border: "1px solid #1e1e1e",
  color: "#f0f0f0",
  fontFamily: "'Space Mono', monospace",
  fontSize: "0.78rem",
  padding: "0.65rem 0.9rem",
  outline: "none",
  caretColor: "#e01c1c",
  boxSizing: "border-box" as const,
};

export default function ProfileEditor({ session, onLogout, onViewProfile }: Props) {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [form, setForm] = useState({
    display_name: "",
    bio: "",
    avatar_url: "",
    background_type: "color",
    background_value: "#0a0a0a",
    music_url: "",
    music_title: "",
    badges: [] as string[],
    links: [] as { platform: string; url: string; display_order: number }[],
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"profile" | "links" | "style" | "music">("profile");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    apiGetProfile(session.username).then((p) => {
      setProfile(p);
      setForm({
        display_name: p.display_name || "",
        bio: p.bio || "",
        avatar_url: p.avatar_url || "",
        background_type: p.background_type || "color",
        background_value: p.background_value || "#0a0a0a",
        music_url: p.music_url || "",
        music_title: p.music_title || "",
        badges: p.badges || [],
        links: p.links || [],
      });
    });
  }, [session.username]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await apiUpdateProfile(session.user_id, form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target?.result as string;
      try {
        const url = await apiUploadAvatar(session.user_id, dataUrl);
        setForm((f) => ({ ...f, avatar_url: url }));
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleBadge = (badge: string) => {
    setForm((f) => ({
      ...f,
      badges: f.badges.includes(badge) ? f.badges.filter((b) => b !== badge) : [...f.badges, badge],
    }));
  };

  const addLink = () => {
    setForm((f) => ({ ...f, links: [...f.links, { platform: "website", url: "", display_order: f.links.length }] }));
  };

  const removeLink = (i: number) => {
    setForm((f) => ({ ...f, links: f.links.filter((_, idx) => idx !== i) }));
  };

  const updateLink = (i: number, key: "platform" | "url", val: string) => {
    setForm((f) => ({ ...f, links: f.links.map((l, idx) => idx === i ? { ...l, [key]: val } : l) }));
  };

  const TABS = [
    { id: "profile", label: "Profile", icon: "User" },
    { id: "links", label: "Links", icon: "Link" },
    { id: "style", label: "Style", icon: "Palette" },
    { id: "music", label: "Music", icon: "Music" },
  ] as const;

  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", color: "#f0f0f0" }}>
      {/* Top bar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 1.5rem", height: "52px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span className="font-bebas" style={{ fontSize: "1.4rem", color: "#fff" }}>
              BAX<span style={{ color: "#e01c1c" }}>.WTF</span>
            </span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#333" }}>
              /{session.username}
            </span>
          </div>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
            <button
              onClick={onViewProfile}
              style={{ background: "none", border: "1px solid #222", cursor: "crosshair", color: "#666", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", padding: "0.35rem 0.8rem" }}
            >
              View Profile
            </button>
            <button className="bax-btn" onClick={handleSave} disabled={saving} style={{ fontSize: "0.75rem", padding: "0.4rem 1.1rem", opacity: saving ? 0.6 : 1 }}>
              {saved ? "Saved ✓" : saving ? "Saving..." : "Save"}
            </button>
            <button onClick={() => { clearSession(); onLogout(); }} style={{ background: "none", border: "none", cursor: "crosshair", color: "#333" }}>
              <Icon name="LogOut" size={16} />
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "5rem 1.5rem 3rem" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: "1px", background: "#1a1a1a", marginBottom: "2rem" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1, background: tab === t.id ? "#111" : "#0d0d0d", border: "none", cursor: "crosshair",
                padding: "0.85rem 0.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.3rem",
                borderTop: tab === t.id ? "2px solid #e01c1c" : "2px solid transparent",
                transition: "background 0.15s",
              }}
            >
              <Icon name={t.icon} size={16} color={tab === t.id ? "#e01c1c" : "#444"} />
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: tab === t.id ? "#fff" : "#444" }}>
                {t.label}
              </span>
            </button>
          ))}
        </div>

        {/* Profile tab */}
        {tab === "profile" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Avatar */}
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.8rem" }}>Avatar</label>
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                <div
                  onClick={() => fileRef.current?.click()}
                  style={{ width: "80px", height: "80px", background: "#111", border: "1px solid #1e1e1e", cursor: "crosshair", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                >
                  {form.avatar_url ? (
                    <img src={form.avatar_url} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <Icon name={uploading ? "Loader" : "Upload"} size={24} color="#333" />
                  )}
                </div>
                <div>
                  <button className="bax-btn-outline" onClick={() => fileRef.current?.click()} style={{ fontSize: "0.7rem", padding: "0.4rem 1rem" }}>
                    {uploading ? "Uploading..." : "Upload Photo"}
                  </button>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.6rem", color: "#333", marginTop: "0.4rem" }}>PNG, JPG, GIF up to 5MB</div>
                </div>
              </div>
              <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleAvatarUpload} />
            </div>

            {/* Display name */}
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Display Name</label>
              <input
                type="text"
                value={form.display_name}
                onChange={(e) => setForm((f) => ({ ...f, display_name: e.target.value }))}
                placeholder={session.username}
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
              />
            </div>

            {/* Bio */}
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Bio</label>
              <textarea
                rows={3}
                value={form.bio}
                onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                placeholder="say something..."
                style={{ ...inputStyle, resize: "none" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
              />
            </div>

            {/* Badges */}
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.8rem" }}>Badges</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {BADGE_OPTIONS.map((badge) => (
                  <button
                    key={badge}
                    onClick={() => toggleBadge(badge)}
                    style={{
                      background: form.badges.includes(badge) ? "#e01c1c" : "#111",
                      border: `1px solid ${form.badges.includes(badge) ? "#e01c1c" : "#222"}`,
                      color: form.badges.includes(badge) ? "#fff" : "#555",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontSize: "0.7rem",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      padding: "0.3rem 0.8rem",
                      cursor: "crosshair",
                      transition: "all 0.15s",
                    }}
                  >
                    {badge}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Links tab */}
        {tab === "links" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {form.links.map((link, i) => (
              <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "center", background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "1rem" }}>
                <select
                  value={link.platform}
                  onChange={(e) => updateLink(i, "platform", e.target.value)}
                  style={{ background: "#111", border: "1px solid #222", color: "#ccc", fontFamily: "'Space Mono', monospace", fontSize: "0.7rem", padding: "0.5rem", outline: "none", cursor: "crosshair", minWidth: "120px" }}
                >
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>{PLATFORM_LABELS[p]}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={link.url}
                  onChange={(e) => updateLink(i, "url", e.target.value)}
                  placeholder="https://..."
                  style={{ ...inputStyle, flex: 1 }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
                />
                <button onClick={() => removeLink(i)} style={{ background: "none", border: "none", cursor: "crosshair", color: "#333", padding: "0.3rem" }}>
                  <Icon name="Trash2" size={14} />
                </button>
              </div>
            ))}
            <button className="bax-btn-outline" onClick={addLink} style={{ fontSize: "0.75rem", padding: "0.6rem 1rem", display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center" }}>
              <Icon name="Plus" size={14} />
              Add Link
            </button>
          </div>
        )}

        {/* Style tab */}
        {tab === "style" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "1rem" }}>Background Preset</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem" }}>
                {BG_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => setForm((f) => ({ ...f, background_type: p.type, background_value: p.value }))}
                    style={{
                      background: p.value,
                      border: `2px solid ${form.background_value === p.value ? "#e01c1c" : "#1a1a1a"}`,
                      cursor: "crosshair",
                      padding: "1.5rem 0.5rem 0.5rem",
                      textAlign: "center",
                      transition: "border-color 0.15s",
                    }}
                  >
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.6rem", letterSpacing: "0.15em", color: "#666", textTransform: "uppercase" }}>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Custom Color</label>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                <input
                  type="color"
                  value={form.background_type === "color" ? form.background_value : "#0a0a0a"}
                  onChange={(e) => setForm((f) => ({ ...f, background_type: "color", background_value: e.target.value }))}
                  style={{ width: "48px", height: "36px", background: "none", border: "1px solid #222", cursor: "crosshair", padding: "2px" }}
                />
                <input
                  type="text"
                  value={form.background_type === "color" ? form.background_value : ""}
                  onChange={(e) => setForm((f) => ({ ...f, background_type: "color", background_value: e.target.value }))}
                  placeholder="#0a0a0a"
                  style={{ ...inputStyle, width: "160px" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
                />
              </div>
            </div>

            {/* Preview strip */}
            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.6rem" }}>Preview</label>
              <div style={{ height: "80px", background: form.background_value, border: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", color: "#fff", opacity: 0.5 }}>bax.wtf/{session.username}</span>
              </div>
            </div>
          </div>
        )}

        {/* Music tab */}
        {tab === "music" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ background: "#0d0d0d", border: "1px solid #1a1a1a", padding: "1.25rem" }}>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: "#555", lineHeight: 1.9, marginBottom: "0" }}>
                Add a <span style={{ color: "#e01c1c" }}>Spotify, SoundCloud, or YouTube</span> track link. It will show as a player on your profile.
              </p>
            </div>

            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Track URL</label>
              <input
                type="text"
                value={form.music_url}
                onChange={(e) => setForm((f) => ({ ...f, music_url: e.target.value }))}
                placeholder="https://open.spotify.com/track/..."
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
              />
            </div>

            <div>
              <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Track Title (shown on profile)</label>
              <input
                type="text"
                value={form.music_title}
                onChange={(e) => setForm((f) => ({ ...f, music_title: e.target.value }))}
                placeholder="Artist — Song Name"
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "#1e1e1e")}
              />
            </div>
          </div>
        )}

        {/* Save bar */}
        <div style={{ marginTop: "2.5rem", display: "flex", justifyContent: "flex-end" }}>
          <button className="bax-btn" onClick={handleSave} disabled={saving} style={{ fontSize: "0.85rem", padding: "0.65rem 2rem", opacity: saving ? 0.6 : 1 }}>
            {saved ? "Saved ✓" : saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
