import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/f4442e74-d6cd-439c-9d09-b931198ea5ca/files/7ce1898f-2104-4e43-94fa-f5988006c63a.jpg";
const MERCH_IMG = "https://cdn.ezst.app/projects/f4442e74-d6cd-439c-9d09-b931198ea5ca/files/1fe690f9-c297-4f6c-abfb-6fd376badbdb.jpg";

const NAV_LINKS = ["Home", "About", "Gallery", "Community", "Merch", "Contact"];

const GALLERY_ITEMS = [
  { id: 1, tag: "DROP 001", title: "SHADOW SERIES" },
  { id: 2, tag: "COLLAB", title: "NEON DEATH" },
  { id: 3, tag: "DROP 002", title: "VOID CUTS" },
  { id: 4, tag: "LIMITED", title: "BLOOD TYPE" },
  { id: 5, tag: "DROP 003", title: "RAW NOISE" },
  { id: 6, tag: "ARCHIVE", title: "ZERO MERCY" },
];

const INITIAL_POSTS = [
  {
    id: 1,
    user: "VOIDWALKER_88",
    time: "2h ago",
    text: "anyone copped the drop 003 void cuts? sizing runs small af but the quality is insane",
    replies: 14,
    likes: 47,
  },
  {
    id: 2,
    user: "BLACKSITE_K",
    time: "5h ago",
    text: "bax is the only brand that gets it. everything else is noise.",
    replies: 8,
    likes: 93,
  },
  {
    id: 3,
    user: "GHOST_PROTOCOL",
    time: "1d ago",
    text: "when is the next collab dropping? need more NEON DEATH pieces asap",
    replies: 21,
    likes: 118,
  },
];

const MERCH = [
  { id: 1, name: "VOID HOODIE", price: "$89", tag: "BESTSELLER" },
  { id: 2, name: "SHADOW TEE", price: "$44", tag: "LOW STOCK" },
  { id: 3, name: "BAX LOGO CAP", price: "$38", tag: "NEW" },
  { id: 4, name: "NEON DEATH JACKET", price: "$149", tag: "LIMITED" },
];

export default function Index() {
  const [activeSection, setActiveSection] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newPost, setNewPost] = useState("");
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileOpen(false);
  };

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    setPosts([
      {
        id: Date.now(),
        user: "ANON_USER",
        time: "just now",
        text: newPost.trim(),
        replies: 0,
        likes: 0,
      },
      ...posts,
    ]);
    setNewPost("");
  };

  const toggleLike = (id: number) => {
    setLikedPosts((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen" style={{ background: "#0a0a0a", color: "#f0f0f0" }}>
      <div className="scanline-overlay" />

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(10,10,10,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "56px",
          }}
        >
          <button
            onClick={() => scrollTo("home")}
            style={{ background: "none", border: "none", cursor: "crosshair" }}
          >
            <span
              className="font-bebas"
              style={{ fontSize: "1.6rem", color: "#fff", letterSpacing: "0.1em" }}
            >
              BAX<span style={{ color: "#e01c1c" }}>.WTF</span>
            </span>
          </button>

          <div style={{ display: "flex", gap: "2rem" }} className="hidden-mobile">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "crosshair",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: activeSection === link ? "#e01c1c" : "#888",
                  transition: "color 0.15s",
                  paddingBottom: "2px",
                  borderBottom: activeSection === link ? "1px solid #e01c1c" : "1px solid transparent",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = activeSection === link ? "#e01c1c" : "#888")
                }
              >
                {link}
              </button>
            ))}
          </div>

          <button className="bax-btn" onClick={() => scrollTo("merch")} style={{ fontSize: "0.75rem", padding: "0.4rem 1.1rem" }}>
            Shop
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "none", border: "none", cursor: "crosshair", display: "none" }}
            className="show-mobile"
          >
            <Icon name={mobileOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>

        {mobileOpen && (
          <div
            style={{
              background: "#0d0d0d",
              borderTop: "1px solid #1a1a1a",
              padding: "1rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "crosshair",
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: activeSection === link ? "#e01c1c" : "#ccc",
                  textAlign: "left",
                }}
              >
                {link}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "56px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.2) contrast(1.4)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(10,10,10,0.95) 40%, rgba(224,28,28,0.08) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "6rem",
            top: "10%",
            bottom: "10%",
            width: "2px",
            background: "linear-gradient(to bottom, transparent, #e01c1c 30%, #e01c1c 70%, transparent)",
            opacity: 0.6,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem 0 8rem",
          }}
        >
          <div className="animate-fade-in-up animate-delay-100">
            <span
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "0.8rem",
                letterSpacing: "0.3em",
                color: "#e01c1c",
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "1.2rem",
              }}
            >
              <span style={{ width: "24px", height: "1px", background: "#e01c1c", display: "inline-block" }} />
              EST. 2024 — NO RULES
            </span>
          </div>

          <h1
            className="glitch font-bebas animate-fade-in-up animate-delay-200"
            data-text="BAX"
            style={{ fontSize: "clamp(6rem, 18vw, 16rem)", lineHeight: 0.85, color: "#fff", position: "relative" }}
          >
            BAX
          </h1>
          <h1
            className="font-bebas animate-fade-in-up animate-delay-300"
            style={{ fontSize: "clamp(6rem, 18vw, 16rem)", lineHeight: 0.85, color: "#e01c1c", display: "block" }}
          >
            .WTF
          </h1>

          <p
            className="animate-fade-in-up animate-delay-400"
            style={{
              marginTop: "2rem",
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.85rem",
              color: "#666",
              maxWidth: "360px",
              lineHeight: 1.8,
            }}
          >
            Bold. Raw. Unfiltered. This is not for everyone — and that's the point.
          </p>

          <div
            className="animate-fade-in-up animate-delay-500"
            style={{ display: "flex", gap: "1rem", marginTop: "2.5rem", flexWrap: "wrap" }}
          >
            <button className="bax-btn" onClick={() => scrollTo("gallery")}>Explore</button>
            <button className="bax-btn-outline" onClick={() => scrollTo("community")}>Join Community</button>
          </div>

          <div style={{ marginTop: "4rem", display: "flex", gap: "3rem", flexWrap: "wrap" }}>
            {[["12K+", "Members"], ["47", "Drops"], ["∞", "Attitude"]].map(([val, label]) => (
              <div key={label}>
                <div className="font-bebas" style={{ fontSize: "2.2rem", color: "#fff", lineHeight: 1 }}>{val}</div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", color: "#555", textTransform: "uppercase", marginTop: "0.2rem" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#333", textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #e01c1c, transparent)" }} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "7rem 1.5rem", maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "7rem", color: "#141414", position: "absolute", top: "4rem", right: "0", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
          01
        </span>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase", display: "block", marginBottom: "1rem" }}>About</span>
            <h2 className="font-bebas" style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", lineHeight: 0.9, color: "#fff", marginBottom: "2rem" }}>
              WE DON'T<br /><span style={{ color: "#e01c1c" }}>FOLLOW</span><br />RULES
            </h2>
            <span style={{ display: "block", width: "48px", height: "3px", background: "#e01c1c", marginBottom: "2rem" }} />
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "#666", lineHeight: 2, marginBottom: "1.5rem" }}>
              BAX was born in a garage in 2024 with one mission: create things that actually mean something. No boardrooms. No compromises. No permission.
            </p>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "#555", lineHeight: 2 }}>
              Every piece we make carries attitude. Every drop is limited. Every community member is family. Welcome to the underground.
            </p>
            <button className="bax-btn" style={{ marginTop: "2.5rem" }} onClick={() => scrollTo("community")}>Our Story</button>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: "-1rem", left: "-1rem", right: "1rem", bottom: "1rem", border: "1px solid #1a1a1a" }} />
            <div style={{ position: "relative", background: "#111", padding: "2rem", border: "1px solid #1a1a1a" }}>
              {[
                { label: "Philosophy", val: "Anti-mainstream. Pro-quality." },
                { label: "Founded", val: "2024, underground" },
                { label: "Community", val: "12,000+ rebels" },
                { label: "Materials", val: "Heavyweight only" },
                { label: "Drops", val: "47 limited releases" },
              ].map(({ label, val }, i) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "1rem 0", borderBottom: i < 4 ? "1px solid #1a1a1a" : "none" }}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.2em", color: "#444", textTransform: "uppercase" }}>{label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "#ccc", textAlign: "right", maxWidth: "55%" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" style={{ background: "#080808", padding: "7rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "7rem", color: "#0e0e0e", position: "absolute", top: "-2rem", right: "0", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>02</span>
          <div style={{ marginBottom: "3.5rem" }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase", display: "block", marginBottom: "0.8rem" }}>Gallery</span>
            <h2 className="font-bebas" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "#fff" }}>THE ARCHIVE</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "#1a1a1a" }}>
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={item.id}
                style={{
                  background: i % 2 === 0 ? "#0d0d0d" : "#111",
                  padding: "2.5rem",
                  cursor: "crosshair",
                  transition: "background 0.2s",
                  position: "relative",
                  overflow: "hidden",
                  minHeight: "200px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#161616";
                  const accent = e.currentTarget.querySelector(".gallery-accent") as HTMLElement;
                  if (accent) accent.style.width = "100%";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = i % 2 === 0 ? "#0d0d0d" : "#111";
                  const accent = e.currentTarget.querySelector(".gallery-accent") as HTMLElement;
                  if (accent) accent.style.width = "0";
                }}
              >
                <div className="gallery-accent" style={{ position: "absolute", top: 0, left: 0, height: "2px", width: "0", background: "#e01c1c", transition: "width 0.3s" }} />
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase", marginBottom: "0.5rem" }}>{item.tag}</span>
                <h3 className="font-bebas" style={{ fontSize: "1.8rem", color: "#fff", lineHeight: 1 }}>{item.title}</h3>
                <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Icon name="ArrowRight" size={14} color="#e01c1c" />
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", color: "#444", textTransform: "uppercase" }}>View</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
            <button className="bax-btn-outline">View All Drops</button>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" style={{ padding: "7rem 1.5rem", maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "7rem", color: "#141414", position: "absolute", top: "4rem", right: "0", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>03</span>
        <div style={{ marginBottom: "3.5rem" }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase", display: "block", marginBottom: "0.8rem" }}>Community</span>
          <h2 className="font-bebas" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "#fff" }}>THE BOARD</h2>
        </div>

        <div style={{ background: "#111", border: "1px solid #1e1e1e", padding: "1.5rem", marginBottom: "1.5rem" }}>
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="say something..."
            rows={3}
            style={{ width: "100%", background: "transparent", border: "none", outline: "none", fontFamily: "'Space Mono', monospace", fontSize: "0.8rem", color: "#ccc", resize: "none", lineHeight: 1.8, caretColor: "#e01c1c" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem", borderTop: "1px solid #1a1a1a", paddingTop: "1rem" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#333" }}>posting as ANON_USER</span>
            <button className="bax-btn" onClick={handlePostSubmit} style={{ fontSize: "0.7rem", padding: "0.4rem 1rem" }}>Post</button>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1a1a1a" }}>
          {posts.map((post) => (
            <div
              key={post.id}
              style={{ background: "#0d0d0d", padding: "1.5rem", borderLeft: "2px solid transparent", transition: "border-color 0.2s" }}
              onMouseEnter={(e) => (e.currentTarget.style.borderLeftColor = "#e01c1c")}
              onMouseLeave={(e) => (e.currentTarget.style.borderLeftColor = "transparent")}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.8rem" }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.15em", color: "#e01c1c" }}>{post.user}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#333" }}>{post.time}</span>
              </div>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", color: "#aaa", lineHeight: 1.8, marginBottom: "1rem" }}>{post.text}</p>
              <div style={{ display: "flex", gap: "1.5rem" }}>
                <button
                  onClick={() => toggleLike(post.id)}
                  style={{ background: "none", border: "none", cursor: "crosshair", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: likedPosts.includes(post.id) ? "#e01c1c" : "#333", display: "flex", alignItems: "center", gap: "0.4rem", transition: "color 0.15s" }}
                >
                  <Icon name="Heart" size={12} />
                  {likedPosts.includes(post.id) ? post.likes + 1 : post.likes}
                </button>
                <button style={{ background: "none", border: "none", cursor: "crosshair", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#333", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <Icon name="MessageSquare" size={12} />
                  {post.replies} replies
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "2rem", textAlign: "center" }}>
          <button className="bax-btn-outline">Load More</button>
        </div>
      </section>

      {/* MERCH */}
      <section id="merch" style={{ background: "#080808", padding: "7rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "7rem", color: "#0e0e0e", position: "absolute", top: "-2rem", right: "0", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>04</span>
          <div style={{ marginBottom: "3.5rem" }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase", display: "block", marginBottom: "0.8rem" }}>Merch</span>
            <h2 className="font-bebas" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "#fff" }}>THE DROPS</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", alignItems: "start" }}>
            <div style={{ position: "relative", overflow: "hidden", gridRow: "span 2" }}>
              <img src={MERCH_IMG} alt="BAX Merch" style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: "400px", filter: "brightness(0.7) contrast(1.2)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 50%)" }} />
              <div style={{ position: "absolute", bottom: "1.5rem", left: "1.5rem" }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase" }}>Current Season</span>
                <h3 className="font-bebas" style={{ fontSize: "2.5rem", color: "#fff", lineHeight: 1 }}>VOID COLLECTION</h3>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#1a1a1a" }}>
              {MERCH.map((item) => (
                <div
                  key={item.id}
                  style={{ background: "#0d0d0d", padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "crosshair", transition: "background 0.15s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "#141414")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "#0d0d0d")}
                >
                  <div>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.6rem", letterSpacing: "0.25em", color: "#e01c1c", textTransform: "uppercase", display: "block" }}>{item.tag}</span>
                    <span className="font-bebas" style={{ fontSize: "1.3rem", color: "#fff" }}>{item.name}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <span className="font-bebas" style={{ fontSize: "1.4rem", color: "#fff" }}>{item.price}</span>
                    <button className="bax-btn" style={{ fontSize: "0.65rem", padding: "0.3rem 0.8rem" }}>Buy</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "#111", border: "1px solid #1a1a1a", padding: "1.5rem" }}>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "#555", lineHeight: 1.9 }}>
                All drops are <span style={{ color: "#e01c1c" }}>strictly limited</span>. Once it's gone, it's gone. No restocks. No exceptions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "7rem 1.5rem", maxWidth: "1200px", margin: "0 auto", position: "relative" }}>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "7rem", color: "#141414", position: "absolute", top: "4rem", right: "0", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>05</span>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }}>
          <div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#e01c1c", textTransform: "uppercase", display: "block", marginBottom: "0.8rem" }}>Contact</span>
            <h2 className="font-bebas" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", color: "#fff", lineHeight: 0.9, marginBottom: "2rem" }}>
              GET IN<br />TOUCH
            </h2>
            <span style={{ display: "block", width: "48px", height: "3px", background: "#e01c1c", marginBottom: "2rem" }} />
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", color: "#555", lineHeight: 2, marginBottom: "2.5rem" }}>
              Collabs, press, or just want to connect — we're here. No corporate email chains. Real talk only.
            </p>

            {[
              { icon: "Mail", label: "EMAIL", val: "hello@bax.wtf" },
              { icon: "Instagram", label: "INSTAGRAM", val: "@bax.wtf" },
              { icon: "Twitter", label: "X / TWITTER", val: "@baxwtf" },
            ].map(({ icon, label, val }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.2rem" }}>
                <div style={{ width: "36px", height: "36px", background: "#111", border: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={icon} size={14} color="#e01c1c" />
                </div>
                <div>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block" }}>{label}</span>
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.75rem", color: "#888" }}>{val}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "#111", border: "1px solid #1a1a1a", padding: "2rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { id: "name", label: "YOUR NAME", placeholder: "ANON" },
                { id: "email", label: "EMAIL", placeholder: "you@nowhere.com" },
              ].map(({ id, label, placeholder }) => (
                <div key={id}>
                  <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>{label}</label>
                  <input
                    type="text"
                    placeholder={placeholder}
                    style={{ width: "100%", background: "#0d0d0d", border: "1px solid #1a1a1a", color: "#ccc", fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", padding: "0.7rem 0.9rem", outline: "none", caretColor: "#e01c1c", boxSizing: "border-box" }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                    onBlur={(e) => (e.currentTarget.style.borderColor = "#1a1a1a")}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>MESSAGE</label>
                <textarea
                  rows={4}
                  placeholder="what's on your mind..."
                  style={{ width: "100%", background: "#0d0d0d", border: "1px solid #1a1a1a", color: "#ccc", fontFamily: "'Space Mono', monospace", fontSize: "0.78rem", padding: "0.7rem 0.9rem", outline: "none", resize: "none", caretColor: "#e01c1c", boxSizing: "border-box" }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#e01c1c")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#1a1a1a")}
                />
              </div>
              <button className="bax-btn" style={{ width: "100%", textAlign: "center" }}>Send Message</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#060606", borderTop: "1px solid #111", padding: "2.5rem 1.5rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <span className="font-bebas" style={{ fontSize: "1.4rem", color: "#fff" }}>BAX<span style={{ color: "#e01c1c" }}>.WTF</span></span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.65rem", color: "#2a2a2a" }}>© 2024 BAX.WTF — ALL RIGHTS RESERVED</span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacy", "Terms"].map((item) => (
              <button key={item} style={{ background: "none", border: "none", cursor: "crosshair", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", color: "#2a2a2a", textTransform: "uppercase" }}>{item}</button>
            ))}
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}