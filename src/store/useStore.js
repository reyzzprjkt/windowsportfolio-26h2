"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

let zTop = 10;
const defaultRect = (i) => ({ x: 90 + i * 36, y: 46 + i * 28, w: 880, h: 580 });

export const useStore = create(
  persist(
    immer((set, get) => ({
      phase: "boot", // boot | lock | signin | desktop | sleep | off
      windows: {}, // appId -> {min,max,z,x,y,w,h,extra}
      theme: "light",
      accent: "#0067C0",
      wallpaper: "auto", // auto (follows theme) | bloom-light | bloom-dark
      brightness: 100,
      volume: 60,
      wifi: true,
      bluetooth: false,
      airplane: false,
      focusAssist: false,
      installed: ["spotify"], // store app ids
      notepadText: "Halo, saya Rizqi — Freelance Vibe Engineer.\n\nJust Do It.\n\nCatatan ini tersimpan otomatis di browser kamu.",
      customFolders: {}, // folderId -> [names]
      binItems: [
        { name: "draft-logo-lama.png", from: "Pictures", size: "1.2 MB" },
        { name: "catatan-2023.txt", from: "Documents", size: "4 KB" },
        { name: "installer-v1.exe", from: "Downloads", size: "88 MB" },
      ],
      settingsSection: "home",
      deviceName: "DESKTOP-RIZQI",
      nightLight: false,
      transparency: true,
      taskbarAlign: "center",
      sprefs: {}, // generic Settings toggles/dropdowns, persisted

      setPhase: (phase) => set((s) => { s.phase = phase; }),
      setPref: (k, v) => set((s) => { s[k] = v; }),

      openApp: (id, extra) =>
        set((s) => {
          const cur = s.windows[id];
          if (cur) { cur.min = false; cur.z = ++zTop; if (extra) cur.extra = extra; }
          else {
            const n = Object.keys(s.windows).length;
            s.windows[id] = { min: false, max: false, z: ++zTop, ...defaultRect(n % 5), extra: extra || null };
          }
        }),
      closeApp: (id) => set((s) => { delete s.windows[id]; }),
      focusApp: (id) => set((s) => { if (s.windows[id]) s.windows[id].z = ++zTop; }),
      toggleMin: (id) => set((s) => { if (s.windows[id]) s.windows[id].min = !s.windows[id].min; }),
      toggleMax: (id) => set((s) => { if (s.windows[id]) { s.windows[id].max = !s.windows[id].max; s.windows[id].z = ++zTop; } }),
      setRect: (id, rect) => set((s) => { if (s.windows[id]) Object.assign(s.windows[id], rect); }),
      minimizeAll: () => set((s) => { Object.values(s.windows).forEach((w) => (w.min = true)); }),
      installApp: (id) => set((s) => { if (!s.installed.includes(id)) s.installed.push(id); }),
      uninstallApp: (id) => set((s) => { s.installed = s.installed.filter((x) => x !== id); delete s.windows[`gen:${id}`]; }),
      setSpref: (k, v) => set((s) => { s.sprefs[k] = v; }),
      addFolder: (folderId, name) => set((s) => { (s.customFolders[folderId] = s.customFolders[folderId] || []).push(name); }),
      emptyBin: () => set((s) => { s.binItems = []; }),
      removeBinItem: (name) => set((s) => { s.binItems = s.binItems.filter((b) => b.name !== name); }),
    })),
    {
      name: "windows-portfolio-rizqi",
      version: 1,
      // v1: generative wallpapers replaced by real Bloom images — any old
      // wallpaper id (bloom/sunset/forest/mono) migrates to "auto".
      migrate: (persisted) => {
        if (persisted && !["auto", "bloom-light", "bloom-dark"].includes(persisted.wallpaper)) {
          persisted.wallpaper = "auto";
        }
        return persisted;
      },
      partialize: (s) => ({
        theme: s.theme, accent: s.accent, wallpaper: s.wallpaper, brightness: s.brightness,
        volume: s.volume, wifi: s.wifi, bluetooth: s.bluetooth, airplane: s.airplane,
        installed: s.installed, notepadText: s.notepadText, customFolders: s.customFolders, binItems: s.binItems,
        deviceName: s.deviceName, nightLight: s.nightLight, transparency: s.transparency,
        taskbarAlign: s.taskbarAlign, sprefs: s.sprefs,
      }),
    }
  )
);

export function usePhone() {
  if (typeof window === "undefined") return false;
  return window.innerWidth <= 820;
}
