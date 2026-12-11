"use client";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { Wifi, WifiOff, Volume2, BatteryMedium, ChevronUp, Bell } from "lucide-react";
import { APPS, STORE_CATALOG } from "@/constants/data";
import { useStore } from "@/store/useStore";
import { WinLogo } from "./Wallpaper";
import AppIcon from "../AppIcon";

export default function Taskbar({ panel, setPanel }) {
  const windows = useStore((s) => s.windows);
  const openApp = useStore((s) => s.openApp);
  const toggleMin = useStore((s) => s.toggleMin);
  const focusApp = useStore((s) => s.focusApp);
  const minimizeAll = useStore((s) => s.minimizeAll);
  const wifi = useStore((s) => s.wifi);
  const airplane = useStore((s) => s.airplane);
  const accent = useStore((s) => s.accent);
  const align = useStore((s) => s.taskbarAlign);
  const transparency = useStore((s) => s.transparency);
  const [now, setNow] = useState(dayjs());
  useEffect(() => { const t = setInterval(() => setNow(dayjs()), 10000); return () => clearInterval(t); }, []);
  const toggle = (p) => setPanel(panel === p ? null : p);
  const running = Object.keys(windows);
  const pinned = ["explorer", "edge", "store", "terminal", "settings"];
  const ids = [...new Set([...pinned, ...running.filter((id) => !id.startsWith("gen:"))])];
  const genRunning = running.filter((id) => id.startsWith("gen:"));

  const btn = "relative w-10 h-10 flex items-center justify-center rounded hover:bg-black/[.06] dark:hover:bg-white/[.1] transition";
  return (
    <footer className={`absolute bottom-0 inset-x-0 h-12 z-[950] flex items-center px-2 border-t border-black/[.07] dark:border-white/[.08] text-neutral-800 dark:text-neutral-100 select-none ${transparency ? "bg-[#F3F3F3]/85 dark:bg-[#202020]/85 backdrop-blur-2xl" : "bg-[#F3F3F3] dark:bg-[#202020]"}`}>
      {align === "center" && (
        <button onClick={() => toggle("widgets")} className="hidden md:flex items-center gap-2 px-2 h-10 rounded hover:bg-black/[.06] dark:hover:bg-white/[.1] text-left" aria-label="Widgets">
          <AppIcon id="weather" size={22} />
          <span className="leading-tight hidden lg:block"><span className="block text-[13px] font-medium">31°C</span><span className="block text-[10px] opacity-60 -mt-0.5">Ngoro, Jombang</span></span>
        </button>
      )}
      <div className={`flex-1 flex items-center gap-0.5 ${align === "left" ? "justify-start pl-1" : "justify-center"}`}>
        <button onClick={() => toggle("start")} className={btn} aria-label="Start"><WinLogo size={21} /></button>
        <button onClick={() => toggle("start")} className={btn} aria-label="Search"><AppIcon id="search" size={22} /></button>
        <button onClick={() => toggle("widgets")} className={btn} aria-label="Widgets panel"><AppIcon id="widget" size={22} /></button>
        {ids.map((id) => {
          const a = APPS.find((x) => x.id === id); if (!a) return null;
          const isOpen = !!windows[id];
          return (
            <button key={id} title={a.name} onClick={() => { if (!isOpen) openApp(id); else if (windows[id].min) { toggleMin(id); focusApp(id); } else toggleMin(id); }} className={btn}>
              <AppIcon id={a.icon} size={24} />
              {isOpen && <span className={`absolute bottom-[3px] h-[3px] rounded-full ${windows[id].min ? "w-1.5 bg-neutral-400" : "w-4"}`} style={windows[id].min ? undefined : { background: accent }} />}
            </button>
          );
        })}
        {genRunning.map((id) => {
          const cat = STORE_CATALOG.find((x) => `gen:${x.id}` === id);
          return (
            <button key={id} onClick={() => { if (windows[id].min) { toggleMin(id); focusApp(id); } else toggleMin(id); }} className={btn} title={cat?.name || id}>
              {cat?.icon
                ? <AppIcon id={cat.icon} size={24} />
                : <span className="w-6 h-6 rounded text-white flex items-center justify-center text-xs font-bold" style={{ background: cat?.color || "#0067C0" }}>{(cat?.name || "A")[0]}</span>}
              <span className={`absolute bottom-[3px] h-[3px] rounded-full ${windows[id].min ? "w-1.5 bg-neutral-400" : "w-4"}`} style={windows[id].min ? undefined : { background: accent }} />
            </button>
          );
        })}
      </div>
      <div className="flex items-center">
        {align === "left" && (
          <button onClick={() => toggle("widgets")} className="hidden md:flex items-center gap-2 px-2 h-10 rounded hover:bg-black/[.06] dark:hover:bg-white/[.1] text-left" aria-label="Widgets">
            <AppIcon id="weather" size={22} />
            <span className="leading-tight hidden lg:block"><span className="block text-[13px] font-medium">31°C</span><span className="block text-[10px] opacity-60 -mt-0.5">Ngoro, Jombang</span></span>
          </button>
        )}
        <button className="p-1.5 rounded hover:bg-black/[.06] dark:hover:bg-white/[.1] hidden sm:block" aria-label="Show hidden icons"><ChevronUp size={15} /></button>
        <button onClick={() => toggle("quick")} className="flex items-center gap-1.5 px-2 h-10 rounded hover:bg-black/[.06] dark:hover:bg-white/[.1]" aria-label="Quick settings">
          {wifi && !airplane ? <Wifi size={15} /> : <WifiOff size={15} />}<Volume2 size={15} /><BatteryMedium size={17} />
        </button>
        <button onClick={() => toggle("calendar")} className="px-2 h-10 rounded hover:bg-black/[.06] dark:hover:bg-white/[.1] text-right leading-tight" aria-label="Clock and calendar">
          <span className="block text-xs">{now.format("HH:mm")}</span>
          <span className="block text-xs">{now.format("DD/MM/YYYY")}</span>
        </button>
        <button className="p-1.5 rounded hover:bg-black/[.06] dark:hover:bg-white/[.1] hidden sm:block" aria-label="Notifications"><Bell size={15} /></button>
        <button onClick={minimizeAll} className="w-[6px] h-12 border-l border-black/10 dark:border-white/10 hover:bg-black/[.08]" aria-label="Show desktop" />
      </div>
    </footer>
  );
}
