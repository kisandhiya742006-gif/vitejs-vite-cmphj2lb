const PROFILE_KEY = "book_library_profile";

export function getProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function clearProfile() {
  localStorage.removeItem(PROFILE_KEY);
}

export const BOY_AVATARS = [
  { id: "boy1", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix&sex=male&backgroundColor=b6e3f4", label: "Felix" },
  { id: "boy2", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Max&sex=male&backgroundColor=c0aede", label: "Max" },
  { id: "boy3", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Leo&sex=male&backgroundColor=d1d4f9", label: "Leo" },
  { id: "boy4", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Noah&sex=male&backgroundColor=ffd5dc", label: "Noah" },
  { id: "boy5", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Ryan&sex=male&backgroundColor=ffdfbf", label: "Ryan" },
  { id: "boy6", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Jack&sex=male&backgroundColor=c1e1c5", label: "Jack" },
];

export const GIRL_AVATARS = [
  { id: "girl1", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Luna&sex=female&backgroundColor=ffd5dc", label: "Luna" },
  { id: "girl2", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Mia&sex=female&backgroundColor=b6e3f4", label: "Mia" },
  { id: "girl3", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Sara&sex=female&backgroundColor=c0aede", label: "Sara" },
  { id: "girl4", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Emma&sex=female&backgroundColor=d1d4f9", label: "Emma" },
  { id: "girl5", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Ruby&sex=female&backgroundColor=ffdfbf", label: "Ruby" },
  { id: "girl6", url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Lily&sex=female&backgroundColor=c1e1c5", label: "Lily" },
];

export const DEFAULT_AVATAR = "https://api.dicebear.com/7.x/adventurer/svg?seed=Guest&backgroundColor=e0e0e0";