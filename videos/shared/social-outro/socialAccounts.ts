export type SocialPlatformId =
  | "website"
  | "facebook"
  | "tiktok"
  | "instagram"
  | "youtube"
  | "threads"
  | "x";

export interface SocialAccountEntry {
  id: SocialPlatformId;
  label: string;
  handle: string;
  category: "web" | "social";
}

export const SAKUSAINS_DEFAULT_SLOGAN = "SakuSains, pelajari dunia, pahami sains!";

export const SAKUSAINS_SOCIAL_ACCOUNTS: readonly SocialAccountEntry[] = [
  { id: "website", label: "Website", handle: "sakusains.akaa.dev", category: "web" },
  { id: "facebook", label: "Facebook", handle: "@sakusains", category: "social" },
  { id: "tiktok", label: "TikTok", handle: "@sakusains", category: "social" },
  { id: "instagram", label: "Instagram", handle: "@sakusains", category: "social" },
  { id: "youtube", label: "YouTube", handle: "@SakuSains", category: "social" },
  { id: "threads", label: "Threads", handle: "@sakusains", category: "social" },
  { id: "x", label: "X", handle: "@sakusains1", category: "social" },
] as const;
