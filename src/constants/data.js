// `icon` is an SVG id in /public/icons (traced from win11React, CC0-1.0).
export const APPS = [
  { id: "explorer", name: "File Explorer", icon: "explorer", color: "#FFC83D", tile: "#FFF4D6" },
  { id: "edge", name: "Microsoft Edge", icon: "edge", color: "#0C88C4", tile: "#DDF3FD" },
  { id: "store", name: "Microsoft Store", icon: "store", color: "#0F7BD7", tile: "#E1F0FC" },
  { id: "settings", name: "Settings", icon: "settings", color: "#5B5FC7", tile: "#E8E9FA" },
  { id: "terminal", name: "Terminal", icon: "terminal", color: "#E8E8E8", tile: "#2B2B2B" },
  { id: "notepad", name: "Notepad", icon: "notepad", color: "#4CC2FF", tile: "#E3F4FF" },
  { id: "calculator", name: "Calculator", icon: "calculator", color: "#4CC2FF", tile: "#E3F4FF" },
  { id: "photos", name: "Photos", icon: "photos", color: "#E81123", tile: "#FDE7E9" },
  { id: "about", name: "Rizqi", icon: "about", color: "#0F7BD7", tile: "#E1F0FC" },
  { id: "recyclebin", name: "Recycle Bin", icon: "recyclebin", color: "#605E5C", tile: "#F0F0F0" },
];
export const appById = (id) => APPS.find((a) => a.id === id);

// Rizqi's real projects. `cover` selects a CSS-drawn silhouette in
// src/components/ProjectCover.js (no binary cover images needed).
export const PROJECTS = [
  {
    id: "portfolio", name: "Portfolio", tag: "Portfolio Hub", year: "2026", color: "#1D9BF0", cover: "xprofile",
    desc: "Hub portfolio bergaya profil X/Twitter — postingan project, Likes & Reposts dari GitHub, semua karya Rizqi dalam satu halaman.",
    stack: ["Next.js", "React", "Tailwind CSS"],
    live: "https://reyzzprjkt.vercel.app", github: "https://github.com/reyzzprjkt/portfolio",
  },
  {
    id: "macos-portfolio", name: "macOS Portfolio", tag: "macOS Simulation", year: "2026", color: "#5E5CE6", cover: "macos",
    desc: "Simulasi macOS di browser — desktop, Dock, menu bar, dan 20+ app yang beneran bisa dipakai, dari Finder sampai WhatsApp dan VS Code.",
    stack: ["Next.js", "React", "Zustand", "Tailwind CSS"],
    live: "https://macos-reyzzprjkt.vercel.app", github: "https://github.com/reyzzprjkt/macosportfolio",
  },
];

// Rizqi's real socials (given 2026-12-11). Label is the platform name
// only, like the Portfolio hub; clicking opens the real account.
export const SOCIALS = [
  { name: "GitHub", url: "https://github.com/reyzzprjkt" },
  { name: "Instagram", url: "https://instagram.com/rezzzackrmn" },
  { name: "Facebook", url: "https://facebook.com/rizqiwoii27" },
  { name: "TikTok", url: "https://tiktok.com/@reyzzprjkt" },
];

export const FS = {
  thispc: { name: "This PC", items: [
    { name: "Desktop", type: "folder", target: "desktop" },
    { name: "Documents", type: "folder", target: "documents" },
    { name: "Downloads", type: "folder", target: "downloads" },
    { name: "Pictures", type: "folder", target: "pictures" },
    { name: "Projects", type: "folder", target: "projects" },
    { name: "Windows (C:)", type: "drive" },
  ]},
  desktop: { name: "Desktop", items: [
    { name: "About Rizqi.txt", type: "file", app: "notepad" },
    { name: "Projects", type: "folder", target: "projects" },
    { name: "Resume Rizqi.pdf", type: "file", app: "about" },
  ]},
  documents: { name: "Documents", items: [
    { name: "Catatan Kerja.txt", type: "file", app: "notepad" },
    { name: "Invoice Template.xlsx", type: "file" },
    { name: "Kontrak Freelance.pdf", type: "file" },
  ]},
  downloads: { name: "Downloads", items: [
    { name: "win11-wallpaper-pack.zip", type: "file" },
    { name: "FigmaSetup.exe", type: "file" },
  ]},
  pictures: { name: "Pictures", items: Array.from({ length: 12 }, (_, i) => ({ name: `rizqi-${String(i + 1).padStart(2, "0")}.jpg`, type: "photo", app: "photos", photo: i })) },
  projects: { name: "Projects", items: PROJECTS.map((p) => ({ name: p.name, type: "project", project: p.id })) },
};

export const STORE_CATALOG = [
  { id: "spotify", name: "Spotify Music", dev: "Spotify AB", rating: 4.6, cat: "Music", color: "#1DB954", price: "Free", icon: "spotify" },
  { id: "netflix", name: "Netflix", dev: "Netflix, Inc.", rating: 4.4, cat: "Entertainment", color: "#E50914", price: "Free" },
  { id: "whatsapp", name: "WhatsApp", dev: "Meta Platforms", rating: 4.5, cat: "Social", color: "#25D366", price: "Free" },
  { id: "telegram", name: "Telegram Desktop", dev: "Telegram FZ-LLC", rating: 4.7, cat: "Social", color: "#229ED9", price: "Free" },
  { id: "vscode", name: "Visual Studio Code", dev: "Microsoft", rating: 4.8, cat: "Developer tools", color: "#007ACC", price: "Free", icon: "code" },
  { id: "zoom", name: "Zoom Workplace", dev: "Zoom Video", rating: 4.2, cat: "Productivity", color: "#2D8CFF", price: "Free" },
  { id: "canva", name: "Canva", dev: "Canva", rating: 4.6, cat: "Design", color: "#8B3DFF", price: "Free" },
  { id: "vlc", name: "VLC media player", dev: "VideoLAN", rating: 4.7, cat: "Multimedia", color: "#FF7900", price: "Free" },
  { id: "tiktok", name: "TikTok", dev: "TikTok Pte. Ltd.", rating: 4.3, cat: "Entertainment", color: "#111111", price: "Free" },
];

export const PHOTOS = Array.from({ length: 12 }, (_, i) => `/photos/rizqi-${String(i + 1).padStart(2, "0")}.jpg`);

/* Real Windows 11 Bloom wallpapers. "auto" follows the theme, like real
   Windows: light theme -> Bloom light, dark theme -> Bloom dark. Picking
   Light or Dark explicitly sticks regardless of theme. */
export const WALLPAPERS = [
  { id: "auto", name: "Bloom (Auto)" },
  { id: "bloom-light", name: "Bloom (Light)", src: "/wallpapers/bloom-light.jpg" },
  { id: "bloom-dark", name: "Bloom (Dark)", src: "/wallpapers/bloom-dark.jpg" },
];
export const wallpaperSrc = (id, theme) =>
  id === "bloom-light" || id === "bloom-dark"
    ? WALLPAPERS.find((w) => w.id === id).src
    : theme === "dark" ? "/wallpapers/bloom-dark.jpg" : "/wallpapers/bloom-light.jpg";
export const wallpaperName = (id) => WALLPAPERS.find((w) => w.id === id)?.name || "Bloom (Auto)";
/* The concrete variant currently applied (for previews that must show the
   actual image rather than the auto split thumbnail). */
export const resolvedWallpaperId = (id, theme) =>
  id === "bloom-light" || id === "bloom-dark" ? id : theme === "dark" ? "bloom-dark" : "bloom-light";
