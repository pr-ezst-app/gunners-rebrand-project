import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { getSession } from "@/lib/api";
import Landing from "./pages/Landing";
import AuthModal from "./pages/AuthModal";
import ProfileEditor from "./pages/ProfileEditor";
import PublicProfile from "./pages/PublicProfile";

const queryClient = new QueryClient();

type View =
  | { type: "landing" }
  | { type: "auth"; mode: "login" | "register" }
  | { type: "editor" }
  | { type: "profile"; username: string };

function detectInitialView(): View {
  const path = window.location.pathname.replace(/^\//, "");
  if (path && path !== "edit") {
    return { type: "profile", username: path };
  }
  const session = getSession();
  if (path === "edit" && session) return { type: "editor" };
  return { type: "landing" };
}

function AppInner() {
  const [view, setView] = useState<View>(detectInitialView);
  const session = getSession();

  const goLanding = () => {
    window.history.pushState({}, "", "/");
    setView({ type: "landing" });
  };

  const goEditor = () => {
    window.history.pushState({}, "", "/edit");
    setView({ type: "editor" });
  };

  const goProfile = (username: string) => {
    window.history.pushState({}, "", `/${username}`);
    setView({ type: "profile", username });
  };

  if (view.type === "landing") {
    return (
      <>
        <Landing onAuth={(mode) => setView({ type: "auth", mode })} />
        {session && (
          <div style={{ position: "fixed", bottom: "1.5rem", right: "1.5rem", zIndex: 100 }}>
            <button className="bax-btn" onClick={goEditor} style={{ fontSize: "0.75rem", padding: "0.5rem 1.1rem" }}>
              Edit My Profile
            </button>
          </div>
        )}
      </>
    );
  }

  if (view.type === "auth") {
    return (
      <>
        <Landing onAuth={(mode) => setView({ type: "auth", mode })} />
        <AuthModal
          view={view.mode}
          onClose={goLanding}
          onSuccess={goEditor}
          onSwitch={(m) => setView({ type: "auth", mode: m })}
        />
      </>
    );
  }

  if (view.type === "editor") {
    const s = getSession();
    if (!s) { goLanding(); return null; }
    return (
      <ProfileEditor
        session={s}
        onLogout={goLanding}
        onViewProfile={() => goProfile(s.username)}
      />
    );
  }

  if (view.type === "profile") {
    return <PublicProfile username={view.username} onHome={goLanding} />;
  }

  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AppInner />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
