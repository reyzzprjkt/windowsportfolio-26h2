"use client";
import { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { Monitor, Power, RefreshCw, Palette, Image as ImageIcon, AppWindow } from "lucide-react";
import { useStore } from "@/store/useStore";
import { APPS, appById, STORE_CATALOG, WALLPAPERS } from "@/constants/data";
import Wallpaper, { WinLogo } from "./Wallpaper";
import WindowFrame from "./WindowFrame";
import Taskbar from "./Taskbar";
import { StartMenu, QuickSettings, CalendarFlyout, WidgetsPanel } from "./Panels";
import Explorer from "@/components/apps/Explorer";
import Edge from "@/components/apps/Edge";
import SettingsApp from "@/components/apps/Settings";
import StoreApp from "@/components/apps/Store";
import TerminalApp from "@/components/apps/Terminal";
import Notepad from "@/components/apps/Notepad";
import CalculatorApp from "@/components/apps/Calculator";
import Photos from "@/components/apps/Photos";
import AboutRizqi from "@/components/apps/About";
import RecycleBinApp from "@/components/apps/RecycleBin";

const CONTENT = { explorer: Explorer, edge: Edge, settings: SettingsApp, store: StoreApp, terminal: TerminalApp, notepad: Notepad, calculator: CalculatorApp, photos: Photos, about: AboutRizqi, recyclebin: RecycleBinApp };

function GenericStoreApp({ id }) {
  const a = STORE_CATALOG.find((x) => `gen:${x.id}` === id);
  if (!a) return null;
  return (
    <div className="h-full flex flex-col items-center justify-center gap-3 p-8 text-center">
      {a.icon
        ? <img src={`/icons/${a.icon}.svg`} alt="" className="w-20 h-20 drop-shadow-lg" />
        : <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-4xl font-bold shadow-lg" style={{ background: a.color }}>{a.name[0]}</div>}
      <h2 className="text-2xl font-semibold">{a.name}</h2>
      <p className="opacity-60 max-w-sm">by {a.dev} · Installed from the Microsoft Store. This is a demo window inside Rizqi's portfolio — the real app would open here.</p>
      <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-xs font-medium">Installed ✓</span>
    </div>
  );
}

function BootScreen() {
  const setPhase = useStore((s) => s.setPhase);
  useEffect(() => { const t = setTimeout(() => setPhase("lock"), 2400); return () => clearTimeout(t); }, []);
  return (
    <div className="absolute inset-0 bg-black flex flex-col items-center justify-center gap-14 anim-fade">
      <WinLogo size={110} />
      <svg className="spinner-ring" width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" fill="none" stroke="#4CC2FF" strokeWidth="3" strokeDasharray="30 90" strokeLinecap="round" /></svg>
    </div>
  );
}

function LockScreen() {
  const setPhase = useStore((s) => s.setPhase);
  const wallpaper = useStore((s) => s.wallpaper);
  const [now, setNow] = useState(dayjs());
  useEffect(() => { const t = setInterval(() => setNow(dayjs()), 5000); return () => clearInterval(t); }, []);
  return (
    <div className="absolute inset-0 cursor-pointer anim-fade" onClick={() => setPhase("signin")}>
      <Wallpaper id={wallpaper} />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/20" />
      <div className="absolute inset-0 flex flex-col items-center pt-[16vh] text-white text-center select-none">
        <p className="text-[92px] leading-none font-extralight drop-shadow-[0_2px_12px_rgba(0,0,0,.45)]">{now.format("HH:mm")}</p>
        <p className="text-2xl mt-2 drop-shadow-[0_1px_8px_rgba(0,0,0,.45)]">{now.format("dddd, MMMM D")}</p>
        <p className="mt-[26vh] text-sm opacity-80 animate-pulse">Click or press any key to sign in</p>
      </div>
    </div>
  );
}

function SignInScreen() {
  const setPhase = useStore((s) => s.setPhase);
  const wallpaper = useStore((s) => s.wallpaper);
  const [pin, setPin] = useState("");
  const [shake, setShake] = useState(false);
  const submit = () => {
    if (!pin.trim()) { setShake(true); setTimeout(() => setShake(false), 450); return; }
    setPhase("desktop");
  };
  return (
    <div className="absolute inset-0 anim-fade">
      <Wallpaper id={wallpaper} blur />
      <div className="absolute inset-0 bg-black/25 flex flex-col items-center justify-center text-white select-none px-6">
        <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#0067C0] to-[#4CC2FF] flex items-center justify-center text-5xl font-semibold shadow-xl">R</div>
        <h1 className="text-4xl font-light mt-4">Rizqi</h1>
        <p className="text-sm opacity-80 mt-1">Freelance Vibe Engineer</p>
        <div className={`mt-6 w-64 ${shake ? "shake" : ""}`}>
          <input type="password" autoFocus value={pin} onChange={(e) => setPin(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="PIN — anything works" className="w-full px-4 py-2.5 rounded bg-white/90 text-neutral-900 outline-none text-center placeholder:text-neutral-500" />
        </div>
        <button onClick={submit} className="mt-3 px-8 py-2 rounded bg-[#0067C0] hover:bg-[#005A9E] text-white text-sm font-medium">Sign in</button>
        <p className="text-xs opacity-70 mt-3">Hint: any PIN or password works — even one character.</p>
        <button onClick={() => setPhase("lock")} className="absolute bottom-8 text-sm opacity-80 hover:opacity-100">← Back</button>
      </div>
    </div>
  );
}

const DESKTOP_ICONS = [
  { label: "This PC", img: "thispc", action: (o) => o("explorer", { folder: "thispc" }) },
  { label: "Recycle Bin", img: "recyclebin", action: (o) => o("recyclebin") },
  { label: "Microsoft Edge", img: "edge", action: (o) => o("edge") },
  { label: "Projects", img: "folder", action: (o) => o("explorer", { folder: "projects" }) },
  { label: "Photos", img: "photos", action: (o) => o("photos") },
  { label: "Rizqi", img: "about", action: (o) => o("about") },
];

function Desktop() {
  const windows = useStore((s) => s.windows);
  const binCount = useStore((s) => s.binItems.length);
  const openApp = useStore((s) => s.openApp);
  const setPref = useStore((s) => s.setPref);
  const wallpaper = useStore((s) => s.wallpaper);
  const brightness = useStore((s) => s.brightness);
  const nightLight = useStore((s) => s.nightLight);
  const [panel, setPanel] = useState(null);
  const [menu, setMenu] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const check = () => setPhone(window.innerWidth <= 820);
    check(); window.addEventListener("resize", check); return () => window.removeEventListener("resize", check);
  }, []);
  const closePanels = () => setPanel(null);

  const cycleWallpaper = () => {
    const i = WALLPAPERS.findIndex((w) => w.id === wallpaper);
    setPref("wallpaper", WALLPAPERS[(i + 1) % WALLPAPERS.length].id);
  };
  const menuItems = [
    { label: "Refresh", icon: RefreshCw, fn: () => setRefreshKey((k) => k + 1) },
    { label: "Next background", icon: ImageIcon, fn: cycleWallpaper },
    { label: "Personalize", icon: Palette, fn: () => { setPref("settingsSection", "personalization"); openApp("settings"); } },
    { label: "Open Terminal", icon: AppWindow, fn: () => openApp("terminal") },
    { label: "About this PC", icon: Monitor, fn: () => { setPref("settingsSection", "about"); openApp("settings"); } },
  ];

  return (
    <div className="absolute inset-0 anim-fade" key={refreshKey}>
      <Wallpaper id={wallpaper} />
      <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${(100 - brightness) / 220})` }} onClick={closePanels}
        onContextMenu={(e) => { e.preventDefault(); setMenu({ x: e.clientX, y: e.clientY }); }} />
      {/* Desktop icons */}
      <div className="absolute left-3 top-3 grid grid-rows-6 grid-flow-col gap-1.5 z-[5]">
        {DESKTOP_ICONS.map((d) => (
          <button key={d.label} onDoubleClick={() => d.action(openApp)} onClick={() => phone && d.action(openApp)}
            className="w-[86px] py-2.5 px-1 rounded flex flex-col items-center gap-1.5 text-white hover:bg-white/[.14] focus:bg-white/[.18] border border-transparent focus:border-white/30">
            <img src={`/icons/${d.label === "Recycle Bin" && binCount === 0 ? "recyclebin-empty" : d.img}.svg`} alt="" draggable={false} className="w-10 h-10 drop-shadow" />
            <span className="text-xs leading-tight text-center drop-shadow-[0_1px_2px_rgba(0,0,0,.8)]">{d.label}</span>
          </button>
        ))}
      </div>
      {/* Windows */}
      {Object.entries(windows).map(([id, win]) => {
        const isGen = id.startsWith("gen:");
        const app = isGen
          ? (() => { const c = STORE_CATALOG.find((x) => `gen:${x.id}` === id); return { id, name: c?.name || "App", icon: c?.icon || null, color: c?.color || "#0067C0", tile: "#E1F0FC" }; })()
          : appById(id);
        const Content = isGen ? null : CONTENT[id];
        if (!app || (!isGen && !Content)) return null;
        return (
          <WindowFrame key={`${id}-${refreshKey}`} app={app} win={win} phone={phone}>
            {isGen ? <GenericStoreApp id={id} /> : <Content key={id} extra={win.extra} />}
          </WindowFrame>
        );
      })}
      {/* Panels */}
      {panel === "start" && <StartMenu close={closePanels} />}
      {panel === "quick" && <QuickSettings close={closePanels} />}
      {panel === "calendar" && <CalendarFlyout />}
      {panel === "widgets" && <WidgetsPanel close={closePanels} />}
      {(panel === "quick" || panel === "calendar" || panel === "widgets") && <div className="absolute inset-0 z-[890]" onClick={closePanels} />}
      {/* Context menu */}
      {menu && (
        <>
          <div className="fixed inset-0 z-[960]" onClick={() => setMenu(null)} onContextMenu={(e) => { e.preventDefault(); setMenu(null); }} />
          <div className="anim-panel fixed z-[970] w-56 rounded-lg p-1.5 bg-[#F8F8F8]/90 dark:bg-[#2C2C2C]/90 backdrop-blur-2xl border border-black/[.08] dark:border-white/[.1] shadow-xl text-neutral-900 dark:text-neutral-100"
            style={{ left: Math.min(menu.x, window.innerWidth - 230), top: Math.min(menu.y, window.innerHeight - 260) }}>
            {menuItems.map((m) => (
              <button key={m.label} onClick={() => { m.fn(); setMenu(null); }} className="w-full flex items-center gap-3 px-3 py-2 rounded hover:bg-black/[.05] dark:hover:bg-white/[.08] text-sm text-left">
                <m.icon size={15} className="text-[#0067C0]" />{m.label}
              </button>
            ))}
          </div>
        </>
      )}
      {nightLight && <div className="absolute inset-0 z-[940] pointer-events-none" style={{ background: "rgba(255,140,40,.16)", mixBlendMode: "multiply" }} />}
      <Taskbar panel={panel} setPanel={setPanel} />
    </div>
  );
}

export default function Shell() {
  const phase = useStore((s) => s.phase);
  const theme = useStore((s) => s.theme);
  const accent = useStore((s) => s.accent);
  const setPhase = useStore((s) => s.setPhase);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  useEffect(() => {
    document.documentElement.style.setProperty("--win-accent", accent);
  }, [accent]);
  useEffect(() => {
    const onKey = () => { if (phase === "lock") setPhase("signin"); };
    window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  return (
    <main className={`fixed inset-0 overflow-hidden ${theme === "dark" ? "dark" : ""}`}>
      <div className={theme === "dark" ? "dark h-full" : "h-full"}>
        {phase === "boot" && <BootScreen />}
        {phase === "lock" && <LockScreen />}
        {phase === "signin" && <SignInScreen />}
        {phase === "desktop" && <Desktop />}
        {phase === "sleep" && (
          <div className="absolute inset-0 bg-black cursor-pointer flex items-end justify-center pb-10" onClick={() => setPhase("lock")}>
            <p className="text-white/40 text-sm flex items-center gap-2"><Power size={15} /> Sleeping — click to wake</p>
          </div>
        )}
        {phase === "off" && (
          <div className="absolute inset-0 bg-black flex flex-col items-center justify-center gap-4">
            <button onClick={() => setPhase("boot")} className="w-16 h-16 rounded-full border-2 border-white/30 text-white/70 flex items-center justify-center hover:bg-white/10" aria-label="Power on"><Power size={26} /></button>
            <p className="text-white/40 text-sm">Press power to start</p>
          </div>
        )}
      </div>
    </main>
  );
}
