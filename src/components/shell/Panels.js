"use client";
import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { Wifi, WifiOff, Bluetooth, Plane, Moon, Search, Power, Settings as SettingsIcon, User, ChevronRight, CalendarDays, Volume2, Sun, BatteryMedium } from "lucide-react";
import { APPS, PROJECTS, STORE_CATALOG } from "@/constants/data";
import { useStore } from "@/store/useStore";
import { WinLogo } from "./Wallpaper";
import { Toggle } from "@/components/apps/Settings";
import AppIcon from "../AppIcon";
import ProjectCover from "../ProjectCover";

const glassCls = (tr) => `${tr ? "bg-[#F8F8F8]/85 dark:bg-[#2C2C2C]/85 backdrop-blur-2xl" : "bg-[#F8F8F8] dark:bg-[#2C2C2C]"} border border-black/[.08] dark:border-white/[.1] shadow-[0_12px_40px_rgba(0,0,0,.35)] text-neutral-900 dark:text-neutral-100`;

export function StartMenu({ close }) {
  const glass = glassCls(useStore((s) => s.transparency));
  const openApp = useStore((s) => s.openApp);
  const setPhase = useStore((s) => s.setPhase);
  const installed = useStore((s) => s.installed);
  const [query, setQuery] = useState("");
  const [power, setPower] = useState(false);
  const all = [
    ...APPS.filter((a) => a.id !== "recyclebin"),
    ...installed.map((id) => STORE_CATALOG.find((a) => a.id === id)).filter(Boolean).map((a) => ({ id: `gen:${a.id}`, name: a.name, storeApp: a })),
  ];
  const list = all.filter((a) => a.name.toLowerCase().includes(query.toLowerCase()));
  const launch = (id) => { openApp(id); close(); };
  return (
    <div className={`anim-panel absolute left-1/2 -translate-x-1/2 bottom-[60px] w-[min(600px,94vw)] rounded-lg overflow-hidden z-[900] ${glass}`}>
      <div className="p-6 pb-3">
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-[9px] text-[#0067C0]" />
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type here to search"
            onKeyDown={(e) => { if (e.key === "Enter" && list[0]) launch(list[0].id); }}
            className="w-full pl-10 pr-3 py-[7px] rounded-full bg-white dark:bg-white/[.08] border-b-2 border-[#0067C0] outline-none text-sm shadow-sm" />
        </div>
      </div>
      <div className="px-8 max-h-[46vh] overflow-y-auto win-scroll">
        <p className="text-xs font-semibold mb-2">{query ? "Results" : "Pinned"}</p>
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1 pb-2">
          {list.map((a) => (
            <button key={a.id} onClick={() => launch(a.id)} className="flex flex-col items-center gap-1.5 py-2.5 rounded hover:bg-black/[.05] dark:hover:bg-white/[.07]">
              {a.storeApp
                ? (a.storeApp.icon
                  ? <AppIcon id={a.storeApp.icon} size={32} />
                  : <span className="w-8 h-8 rounded-md flex items-center justify-center text-white font-bold" style={{ background: a.storeApp.color }}>{a.storeApp.name[0]}</span>)
                : <AppIcon id={a.icon} size={32} />}
              <span className="text-[11px] leading-tight text-center line-clamp-2">{a.name}</span>
            </button>
          ))}
          {list.length === 0 && <p className="col-span-full text-sm opacity-55 py-4">No results for "{query}"</p>}
        </div>
        {!query && <>
          <p className="text-xs font-semibold mt-3 mb-1.5">Recommended</p>
          <div className="grid sm:grid-cols-2 gap-1 pb-4">
            {PROJECTS.map((p) => (
              <button key={p.id} onClick={() => launch("edge")} onDoubleClick={() => {}} className="flex items-center gap-3 p-2 rounded hover:bg-black/[.05] dark:hover:bg-white/[.07] text-left"
                onClickCapture={() => { useStore.getState().openApp("edge", { project: p.id }); close(); }}>
                <ProjectCover project={p} size={32} className="rounded border border-black/[.06] dark:border-white/[.08]" />
                <span className="min-w-0"><span className="block text-[13px] font-medium truncate">{p.name}</span><span className="block text-[11px] opacity-55">{p.tag} · {p.year}</span></span>
              </button>
            ))}
          </div>
        </>}
      </div>
      <div className="relative flex items-center justify-between px-8 py-3 bg-black/[.04] dark:bg-white/[.04] border-t border-black/[.05] dark:border-white/[.06]">
        <button className="flex items-center gap-2.5 px-2 py-1 rounded hover:bg-black/[.05] dark:hover:bg-white/[.07]" onClick={() => launch("about")}>
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0067C0] to-[#4CC2FF] text-white flex items-center justify-center text-sm font-bold">R</span>
          <span className="text-sm">Rizqi</span>
        </button>
        <div className="relative">
          <button onClick={() => setPower(!power)} className="p-2 rounded hover:bg-black/[.05] dark:hover:bg-white/[.07]" aria-label="Power"><Power size={17} /></button>
          {power && (
            <div className={`anim-panel absolute right-0 bottom-11 w-44 rounded-lg p-1.5 z-10 ${glass}`}>
              {[["Sleep", "sleep"], ["Restart", "boot"], ["Shut down", "off"]].map(([label, phase]) => (
                <button key={phase} onClick={() => { close(); setPhase(phase); }} className="w-full flex items-center gap-2.5 px-3 py-2 rounded hover:bg-black/[.05] dark:hover:bg-white/[.07] text-sm text-left">
                  <Power size={14} />{label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function QuickSettings({ close }) {
  const glass = glassCls(useStore((s) => s.transparency));
  const s = useStore();
  const Tile = ({ icon: Icon, label, on, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-start gap-2 p-3 rounded-md text-left transition ${on ? "bg-[#0067C0] text-white" : "bg-white/70 dark:bg-white/[.07] hover:bg-black/[.05] dark:hover:bg-white/[.12]"}`}>
      <Icon size={17} /><span className="text-xs">{label}</span>
    </button>
  );
  return (
    <div className={`anim-panel absolute right-3 bottom-[60px] w-[min(360px,94vw)] rounded-lg p-4 z-[900] ${glass}`}>
      <div className="grid grid-cols-3 gap-2">
        <Tile icon={s.wifi ? Wifi : WifiOff} label={s.wifi ? "Wi-Fi · IndiHome" : "Wi-Fi off"} on={s.wifi && !s.airplane} onClick={() => s.setPref("wifi", !s.wifi)} />
        <Tile icon={Bluetooth} label="Bluetooth" on={s.bluetooth} onClick={() => s.setPref("bluetooth", !s.bluetooth)} />
        <Tile icon={Plane} label="Airplane mode" on={s.airplane} onClick={() => s.setPref("airplane", !s.airplane)} />
        <Tile icon={Moon} label="Dark mode" on={s.theme === "dark"} onClick={() => s.setPref("theme", s.theme === "dark" ? "light" : "dark")} />
        <Tile icon={User} label="Focus assist" on={s.focusAssist} onClick={() => s.setPref("focusAssist", !s.focusAssist)} />
        <Tile icon={SettingsIcon} label="All settings" on={false} onClick={() => { s.openApp("settings"); close(); }} />
      </div>
      <div className="mt-4 space-y-3.5 px-1">
        <label className="flex items-center gap-3 text-sm"><Sun size={17} className="shrink-0 opacity-70" /><input type="range" min={40} max={100} value={s.brightness} onChange={(e) => s.setPref("brightness", Number(e.target.value))} className="flex-1 accent-[#0067C0]" /><span className="text-xs w-8 text-right">{s.brightness}%</span></label>
        <label className="flex items-center gap-3 text-sm"><Volume2 size={17} className="shrink-0 opacity-70" /><input type="range" min={0} max={100} value={s.volume} onChange={(e) => s.setPref("volume", Number(e.target.value))} className="flex-1 accent-[#0067C0]" /><span className="text-xs w-8 text-right">{s.volume}%</span></label>
      </div>
      <div className="flex items-center gap-2 mt-4 pt-3 border-t border-black/[.07] dark:border-white/[.08] text-xs opacity-75">
        <BatteryMedium size={16} /> 87% · Balanced {s.airplane && "· Airplane mode is on"}
      </div>
    </div>
  );
}

export function CalendarFlyout() {
  const glass = glassCls(useStore((s) => s.transparency));
  const now = dayjs();
  const cells = useMemo(() => {
    const start = now.startOf("month");
    const lead = (start.day() + 6) % 7; // Monday start
    return [...Array(lead).fill(null), ...Array(start.daysInMonth()).fill(0).map((_, i) => i + 1)];
  }, []);
  return (
    <div className={`anim-panel absolute right-3 bottom-[60px] w-[min(340px,94vw)] rounded-lg p-4 z-[900] ${glass}`}>
      <p className="text-sm font-semibold flex items-center gap-2"><CalendarDays size={16} className="text-[#0067C0]" />{now.format("dddd, MMMM D")}</p>
      <div className="grid grid-cols-7 gap-0.5 mt-3 text-center text-xs">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span key={d} className="opacity-50 py-1">{d}</span>)}
        {cells.map((d, i) => d == null ? <span key={i} /> : (
          <span key={i} className={`py-1.5 rounded-full ${d === now.date() ? "bg-[#0067C0] text-white font-bold" : "hover:bg-black/[.05] dark:hover:bg-white/[.08]"}`}>{d}</span>
        ))}
      </div>
      <div className="mt-3 pt-3 border-t border-black/[.07] dark:border-white/[.08] text-[13px] space-y-1.5">
        <p className="flex justify-between"><span>Freelance standup</span><span className="opacity-55">09:00</span></p>
        <p className="flex justify-between"><span>Fiber maintenance — Ngoro</span><span className="opacity-55">13:00</span></p>
      </div>
    </div>
  );
}

export function WidgetsPanel({ close }) {
  const glass = glassCls(useStore((s) => s.transparency));
  const openApp = useStore((s) => s.openApp);
  const now = dayjs();
  const go = (id, extra) => { openApp(id, extra); close(); };
  return (
    <div className={`anim-left absolute left-3 top-3 bottom-[60px] w-[min(400px,94vw)] rounded-lg z-[900] overflow-y-auto win-scroll ${glass}`}>
      <div className="p-5">
        <p className="text-2xl font-semibold">{now.format("dddd")}</p>
        <p className="opacity-60 text-sm">{now.format("MMMM D, YYYY")} · {now.format("HH:mm")} WIB</p>
        <div className="mt-4 p-4 rounded-xl text-white" style={{ background: "linear-gradient(120deg,#0b5cad,#38bdf8)" }}>
          <div className="flex items-center justify-between">
            <div><p className="text-4xl font-light">31°</p><p className="text-sm opacity-90 mt-1">Partly cloudy</p><p className="text-xs opacity-75">Ngoro, Jombang · H 33° L 24°</p></div>
            <AppIcon id="weather" size={56} />
          </div>
          <div className="flex justify-between mt-4 text-center text-xs">
            {[["Tue", "30°"], ["Wed", "31°"], ["Thu", "29°"], ["Fri", "32°"]].map(([d, t]) => <span key={d} className="bg-white/15 rounded-lg px-3 py-2">{d}<br /><b>{t}</b></span>)}
          </div>
        </div>
        <p className="text-sm font-semibold mt-5 mb-2">Top stories — Rizqi's projects</p>
        <div className="space-y-2">
          {PROJECTS.map((p) => (
            <button key={p.id} onClick={() => go("edge", { project: p.id })} className="w-full text-left p-3.5 rounded-xl bg-white/70 dark:bg-white/[.06] hover:shadow transition">
              <div className="flex items-center gap-2"><ProjectCover project={p} size={24} className="rounded border border-black/[.06] dark:border-white/[.08]" /><span className="text-xs opacity-55">{p.tag} · {p.year}</span><ChevronRight size={13} className="ml-auto opacity-40" /></div>
              <p className="font-semibold mt-1.5">{p.name}</p><p className="text-[13px] opacity-65 mt-0.5">{p.desc}</p>
            </button>
          ))}
        </div>
        <button onClick={() => go("about")} className="w-full mt-4 p-4 rounded-xl text-left text-white" style={{ background: "linear-gradient(120deg,#744DA9,#E81123)" }}>
          <p className="font-semibold">Rizqi — Freelance Vibe Engineer</p>
          <p className="text-sm opacity-85">"Just Do It." Tap to open the full profile.</p>
        </button>
      </div>
    </div>
  );
}
