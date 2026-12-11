"use client";
import { ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { wallpaperSrc, resolvedWallpaperId } from "@/constants/data";

/* ---------- shared primitives, styled after the real Windows 11 Settings ---------- */

export function Toggle({ on, onClick }) {
  const accent = useStore((s) => s.accent);
  return (
    <button onClick={(e) => { e.stopPropagation(); onClick && onClick(); }} aria-checked={!!on}
      className="shrink-0 w-[40px] h-[20px] rounded-full relative transition-colors border border-black/20 dark:border-white/25"
      style={{ background: on ? accent : "transparent" }}>
      <span className={`absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all ${on ? "left-[24px] bg-white" : "left-[3px] bg-neutral-500 dark:bg-neutral-300"}`} />
    </button>
  );
}

export function Group({ children, className = "" }) {
  return (
    <div className={`rounded-[6px] border border-black/[.06] dark:border-white/[.07] bg-white/70 dark:bg-white/[.045] shadow-[0_1px_2px_rgba(0,0,0,.05)] divide-y divide-black/[.05] dark:divide-white/[.05] overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/** Real-Settings style row: icon + title + subtitle … control / chevron */
export function Row({ icon: Icon, iconColor = "#5B5FC7", title, sub, onClick, children, chevron }) {
  const inner = (
    <>
      {Icon && (
        <span className="shrink-0 w-6 flex justify-center">
          {typeof Icon === "string"
            ? <img src={`/icons/${Icon}.svg`} alt="" className="w-[22px] h-[22px]" />
            : <Icon size={19} style={{ color: iconColor }} strokeWidth={1.7} />}
        </span>
      )}
      <span className="flex-1 min-w-0">
        <span className="block text-[14px] leading-snug">{title}</span>
        {sub && <span className="block text-[12.5px] opacity-55 leading-snug mt-px truncate">{sub}</span>}
      </span>
      {children && <span className="shrink-0 flex items-center gap-2" onClick={(e) => e.stopPropagation()}>{children}</span>}
      {(chevron || onClick) && <ChevronRight size={15} className="shrink-0 opacity-40" />}
    </>
  );
  const cls = "w-full flex items-center gap-3.5 px-4 py-[13px] text-left";
  return onClick
    ? <button onClick={onClick} className={`${cls} hover:bg-black/[.035] dark:hover:bg-white/[.05] transition-colors`}>{inner}</button>
    : <div className={cls}>{inner}</div>;
}

export function SectionTitle({ children }) {
  return <h2 className="text-[15px] font-semibold mt-6 mb-2 first:mt-0">{children}</h2>;
}

export function Select({ value, onChange, options, className = "" }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className={`text-[13.5px] px-2.5 py-[7px] rounded-[5px] bg-white dark:bg-white/[.08] border border-black/[.12] dark:border-white/[.14] shadow-sm outline-none min-w-[150px] ${className}`}>
      {options.map((o) => <option key={o.value ?? o} value={o.value ?? o}>{o.label ?? o}</option>)}
    </select>
  );
}

export function Slider({ value, onChange, min = 0, max = 100 }) {
  const accent = useStore((s) => s.accent);
  return <input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-44 sm:w-56" style={{ accentColor: accent }} />;
}

export function WallpaperArt({ id, className = "" }) {
  const theme = useStore((s) => s.theme);
  // "auto" thumbnail: light Bloom on the left half, dark Bloom on the right.
  if (id === "auto") {
    return (
      <div className={`relative overflow-hidden bg-[#0b3d91] ${className}`}>
        <img src="/wallpapers/bloom-light.jpg" alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover object-center" />
        <img src="/wallpapers/bloom-dark.jpg" alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover object-center" style={{ clipPath: "inset(0 0 0 50%)" }} />
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden bg-[#0b3d91] ${className}`}>
      <img src={wallpaperSrc(id, theme)} alt="" draggable={false} className="absolute inset-0 w-full h-full object-cover object-center" />
    </div>
  );
}

export function DeviceCard({ onRename }) {
  const deviceName = useStore((s) => s.deviceName);
  const wallpaper = useStore((s) => s.wallpaper);
  const theme = useStore((s) => s.theme);
  return (
    <div className="flex items-center gap-4">
      <WallpaperArt id={resolvedWallpaperId(wallpaper, theme)} className="w-[104px] h-[66px] rounded-[5px] shadow border border-black/10 shrink-0" />
      <div className="min-w-0">
        <p className="text-[16px] font-semibold leading-tight truncate">{deviceName}</p>
        <p className="text-[13px] opacity-60">Portfolio PC · Windows 11 Pro</p>
        {onRename
          ? <button onClick={onRename} className="text-[13px] mt-0.5 hover:underline" style={{ color: "var(--win-accent,#0067C0)" }}>Rename</button>
          : <p className="text-[13px] opacity-60 mt-0.5">Rizqi's device</p>}
      </div>
    </div>
  );
}

/* small hook for the generic persisted settings prefs */
export function useSpref(key, fallback) {
  const v = useStore((s) => s.sprefs[key]);
  const setSpref = useStore((s) => s.setSpref);
  return [v === undefined ? fallback : v, (nv) => setSpref(key, nv)];
}
