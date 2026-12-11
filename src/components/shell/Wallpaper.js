"use client";
import { useEffect } from "react";
import { WALLPAPERS, wallpaperSrc } from "@/constants/data";
import { useStore } from "@/store/useStore";

/* Desktop / lock-screen background: the real Bloom image, cover + centered.
   id "auto" follows the theme; explicit Light/Dark sticks. */
export default function Wallpaper({ id, blur }) {
  const theme = useStore((s) => s.theme);
  const src = wallpaperSrc(id, theme);
  // Preload both variants so theme switches don't flash.
  useEffect(() => {
    WALLPAPERS.forEach((w) => { if (w.src) { const img = new Image(); img.src = w.src; } });
  }, []);
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0b3d91]">
      <img
        src={src}
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-center select-none"
        style={blur ? { filter: "blur(14px) brightness(.92)", transform: "scale(1.06)" } : undefined}
      />
    </div>
  );
}
export function WinLogo({ size = 18, color = "#00ADEF" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"><path fill={color} d="M3 5.5 10.8 4.4v7.1H3zM12.2 4.2 21 3v8.5h-8.8zM3 12.7h7.8v7.1L3 18.7zM12.2 12.7H21V21l-8.8-1.3z" /></svg>
  );
}
