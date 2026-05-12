const URLS = {
  auth: "https://functions.poehali.dev/ad9f0aba-4754-4b3f-af30-d3ef9decfa3c",
  profile: "https://functions.poehali.dev/413a8cdc-9ee9-4aa7-b288-f6fe4dbbe4b5",
  view: "https://functions.poehali.dev/f76d7398-f9da-4758-9387-02f1a3fe8bed",
  upload: "https://functions.poehali.dev/6343105b-2ed6-4244-8b05-2d7e6bb9692f",
};

export interface ProfileData {
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  background_type: string;
  background_value: string;
  music_url: string | null;
  music_title: string | null;
  badges: string[];
  view_count: number;
  links: { platform: string; url: string; display_order: number }[];
}

export async function apiAuth(action: "register" | "login", data: Record<string, string>) {
  const res = await fetch(URLS.auth, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...data }),
  });
  const text = await res.text();
  const json = JSON.parse(typeof text === "string" && text.startsWith('"') ? JSON.parse(text) : text);
  if (!res.ok) throw new Error(json.error || "Request failed");
  return json;
}

export async function apiGetProfile(username: string): Promise<ProfileData> {
  const res = await fetch(`${URLS.profile}?username=${encodeURIComponent(username)}`);
  const text = await res.text();
  const json = JSON.parse(typeof text === "string" && text.startsWith('"') ? JSON.parse(text) : text);
  if (!res.ok) throw new Error(json.error || "Not found");
  return json;
}

export async function apiUpdateProfile(userId: string, data: Partial<ProfileData> & { links?: ProfileData["links"] }) {
  const res = await fetch(URLS.profile, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-User-Id": userId },
    body: JSON.stringify(data),
  });
  const text = await res.text();
  const json = JSON.parse(typeof text === "string" && text.startsWith('"') ? JSON.parse(text) : text);
  if (!res.ok) throw new Error(json.error || "Update failed");
  return json;
}

export async function apiIncrementView(username: string) {
  const res = await fetch(URLS.view, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  const text = await res.text();
  return JSON.parse(typeof text === "string" && text.startsWith('"') ? JSON.parse(text) : text);
}

export async function apiUploadAvatar(userId: string, dataUrl: string): Promise<string> {
  const res = await fetch(URLS.upload, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-User-Id": userId },
    body: JSON.stringify({ data_url: dataUrl }),
  });
  const text = await res.text();
  const json = JSON.parse(typeof text === "string" && text.startsWith('"') ? JSON.parse(text) : text);
  if (!res.ok) throw new Error(json.error || "Upload failed");
  return json.url;
}

export const PLATFORM_ICONS: Record<string, string> = {
  instagram: "Instagram",
  twitter: "Twitter",
  tiktok: "Music2",
  youtube: "Youtube",
  discord: "MessageCircle",
  github: "Github",
  twitch: "Tv2",
  spotify: "Music",
  website: "Globe",
  email: "Mail",
  telegram: "Send",
  snapchat: "Camera",
  facebook: "Facebook",
  linkedin: "Linkedin",
  reddit: "MessageSquare",
};

export const PLATFORM_LABELS: Record<string, string> = {
  instagram: "Instagram",
  twitter: "X / Twitter",
  tiktok: "TikTok",
  youtube: "YouTube",
  discord: "Discord",
  github: "GitHub",
  twitch: "Twitch",
  spotify: "Spotify",
  website: "Website",
  email: "Email",
  telegram: "Telegram",
  snapchat: "Snapchat",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  reddit: "Reddit",
};

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem("bax_session") || "null");
  } catch {
    return null;
  }
}

export function saveSession(data: { token: string; user_id: string; username: string }) {
  localStorage.setItem("bax_session", JSON.stringify(data));
}

export function clearSession() {
  localStorage.removeItem("bax_session");
}
