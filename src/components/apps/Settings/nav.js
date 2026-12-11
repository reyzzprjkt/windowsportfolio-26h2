import {
  House, Monitor, Bluetooth, Globe, Palette, LayoutGrid, CircleUserRound,
  Clock3, Gamepad2, Accessibility, ShieldCheck, ArrowDownToLine,
} from "lucide-react";

export const NAV = [
  { id: "home", name: "Home", icon: House, color: "#0067C0" },
  { id: "system", name: "System", icon: Monitor, color: "#4C6FFF" },
  { id: "bluetooth", name: "Bluetooth & devices", icon: Bluetooth, color: "#0078D4" },
  { id: "network", name: "Network & internet", icon: Globe, color: "#038387" },
  { id: "personalization", name: "Personalization", icon: Palette, color: "#8764B8" },
  { id: "apps", name: "Apps", icon: LayoutGrid, color: "#D83B01" },
  { id: "accounts", name: "Accounts", icon: CircleUserRound, color: "#0078D4" },
  { id: "timelanguage", name: "Time & language", icon: Clock3, color: "#4F6BED" },
  { id: "gaming", name: "Gaming", icon: Gamepad2, color: "#107C10" },
  { id: "accessibility", name: "Accessibility", icon: Accessibility, color: "#0067C0" },
  { id: "privacy", name: "Privacy & security", icon: ShieldCheck, color: "#69797E" },
  { id: "windowsupdate", name: "Windows Update", icon: ArrowDownToLine, color: "#0067C0" },
];

/* Search index: label -> page (+ optional sub-page) */
export const SEARCH_INDEX = [
  ["Display", "system", "display"], ["Brightness", "system", "display"], ["Night light", "system", "display"],
  ["Scale and layout", "system", "display"], ["Resolution", "system", "display"],
  ["Sound", "system", "sound"], ["Volume", "system", "sound"],
  ["Notifications", "system", "notifications"], ["Focus", "system", "focus"],
  ["Power & battery", "system", "power"], ["Battery saver", "system", "power"],
  ["Storage", "system", "storage"], ["About", "system", "about"], ["Device name", "system", "about"],
  ["Rename this PC", "home", null], ["Multitasking", "system", "multitasking"], ["Clipboard", "system", "clipboard"],
  ["Recovery", "system", "recovery"], ["Activation", "system", "activation"], ["Remote Desktop", "system", "remotedesktop"],
  ["Bluetooth", "bluetooth", null], ["Devices", "bluetooth", null], ["Add device", "bluetooth", null],
  ["Wi-Fi", "network", "wifi"], ["Airplane mode", "network", null], ["Mobile hotspot", "network", null],
  ["Background", "personalization", "background"], ["Colors", "personalization", "colors"],
  ["Dark mode", "personalization", "colors"], ["Accent color", "personalization", "colors"],
  ["Transparency effects", "personalization", "colors"], ["Themes", "personalization", "themes"],
  ["Lock screen", "personalization", "lockscreen"], ["Start", "personalization", "start"],
  ["Taskbar", "personalization", "taskbar"], ["Taskbar alignment", "personalization", "taskbar"],
  ["Fonts", "personalization", "fonts"],
  ["Installed apps", "apps", null], ["Uninstall", "apps", null],
  ["Your info", "accounts", null], ["Sign-in options", "accounts", null], ["PIN", "accounts", null],
  ["Date & time", "timelanguage", null], ["Language", "timelanguage", null], ["Typing", "timelanguage", null],
  ["Game Mode", "gaming", null], ["Xbox Game Bar", "gaming", null],
  ["Text size", "accessibility", null], ["Magnifier", "accessibility", null], ["Narrator", "accessibility", null], ["Contrast themes", "accessibility", null],
  ["Windows Security", "privacy", null], ["Find my device", "privacy", null], ["Diagnostics", "privacy", null],
  ["Windows Update", "windowsupdate", null], ["Check for updates", "windowsupdate", null], ["Update history", "windowsupdate", null],
  ["Microsoft 365", "home", null], ["OneDrive", "home", null],
].map(([label, page, sub]) => ({ label, page, sub }));
