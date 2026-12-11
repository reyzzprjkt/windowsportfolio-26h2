"use client";
import { useState } from "react";
import dayjs from "dayjs";
import {
  Bluetooth, Mouse, Keyboard, Smartphone, Plus, Wifi, WifiOff, Plane, Radio,
  Monitor, Volume2, Cloud, RefreshCw, Check, Loader2, KeyRound, Fingerprint,
  Globe, Type, Gamepad2, Captions, Eye, ShieldCheck, MapPin, Trash2, History,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { APPS, STORE_CATALOG, wallpaperName } from "@/constants/data";
import AppIcon from "@/components/AppIcon";
import { Group, Row, Toggle, Select, SectionTitle, DeviceCard, useSpref } from "./ui";

/* ------------------------------- Home ------------------------------- */
export function HomePage({ go }) {
  const setPref = useStore((s) => s.setPref);
  const deviceName = useStore((s) => s.deviceName);
  const wifi = useStore((s) => s.wifi);
  const wallpaper = useStore((s) => s.wallpaper);
  const theme = useStore((s) => s.theme);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(deviceName);
  const [checking, setChecking] = useState(false);
  const [wu, setWu] = useSpref("wuHome", "Last checked: Today, 09:14");
  const check = () => {
    setChecking(true);
    setTimeout(() => { setChecking(false); setWu(`Last checked: Today, ${dayjs().format("HH:mm")}`); }, 1800);
  };
  return (
    <div>
      {renaming ? (
        <div className="flex items-center gap-2 mb-5">
          <input autoFocus value={name} onChange={(e) => setName(e.target.value.toUpperCase().slice(0, 15))}
            className="px-3 py-2 rounded-[5px] bg-white dark:bg-white/[.08] border border-black/15 dark:border-white/15 outline-none text-[15px] font-semibold w-56" />
          <button onClick={() => { if (name.trim()) setPref("deviceName", name.trim()); setRenaming(false); }} className="px-3 py-2 rounded-[5px] text-white text-[13.5px]" style={{ background: "var(--win-accent,#0067C0)" }}>Save</button>
          <button onClick={() => setRenaming(false)} className="px-3 py-2 rounded-[5px] bg-black/[.05] dark:bg-white/[.1] text-[13.5px]">Cancel</button>
        </div>
      ) : (
        <div className="mb-5"><DeviceCard onRename={() => { setName(deviceName); setRenaming(true); }} /></div>
      )}
      <div className="grid sm:grid-cols-3 gap-3 mb-2">
        <div className="rounded-[6px] border border-black/[.06] dark:border-white/[.07] bg-white/70 dark:bg-white/[.045] shadow-sm p-4">
          <span className="w-9 h-9 rounded-full bg-[#D83B01]/10 flex items-center justify-center mb-2"><span className="text-[#D83B01] font-bold text-sm">M</span></span>
          <p className="text-[14.5px] font-medium">Microsoft 365</p>
          <p className="text-[12.5px] opacity-55 mt-0.5">Free trial available</p>
          <button onClick={() => go("accounts")} className="text-[13px] mt-2 hover:underline" style={{ color: "var(--win-accent,#0067C0)" }}>View benefits</button>
        </div>
        <div className="rounded-[6px] border border-black/[.06] dark:border-white/[.07] bg-white/70 dark:bg-white/[.045] shadow-sm p-4">
          <span className="mb-2 block"><img src="/icons/onedrive.svg" alt="" className="w-9 h-9" /></span>
          <p className="text-[14.5px] font-medium">OneDrive</p>
          <p className="text-[12.5px] opacity-55 mt-0.5">Backed up · 3.2 GB of 5 GB used</p>
          <button onClick={() => go("accounts")} className="text-[13px] mt-2 hover:underline" style={{ color: "var(--win-accent,#0067C0)" }}>Manage</button>
        </div>
        <div className="rounded-[6px] border border-black/[.06] dark:border-white/[.07] bg-white/70 dark:bg-white/[.045] shadow-sm p-4">
          <span className="w-9 h-9 rounded-full bg-[#0067C0]/10 flex items-center justify-center mb-2"><RefreshCw size={17} className={checking ? "animate-spin text-[#0067C0]" : "text-[#0067C0]"} /></span>
          <p className="text-[14.5px] font-medium">Windows Update</p>
          <p className="text-[12.5px] opacity-55 mt-0.5">{checking ? "Checking for updates…" : "You're up to date"}</p>
          <button onClick={check} disabled={checking} className="text-[13px] mt-2 hover:underline disabled:opacity-50" style={{ color: "var(--win-accent,#0067C0)" }}>Check for updates</button>
          <p className="text-[11.5px] opacity-45">{wu}</p>
        </div>
      </div>
      <SectionTitle>Recommended settings</SectionTitle>
      <Group>
        <Row icon={Monitor} iconColor="#4C6FFF" title="Display" sub="Brightness, night light, scale" onClick={() => go("system", "display")} />
        <Row icon={Wifi} iconColor="#038387" title="Wi-Fi" sub={wifi ? "Connected to IndiHome-Ngoro" : "Off"}>
          <Toggle on={wifi} onClick={() => setPref("wifi", !wifi)} />
        </Row>
        <Row icon={Volume2} iconColor="#038387" title="Sound" sub="Volume and output device" onClick={() => go("system", "sound")} />
        <Row icon={KeyRound} iconColor="#986F0B" title="Sign-in options" sub="PIN, password, Windows Hello" onClick={() => go("accounts")} />
      </Group>
      <SectionTitle>Personalize your device</SectionTitle>
      <div className="rounded-[6px] border border-black/[.06] dark:border-white/[.07] bg-white/70 dark:bg-white/[.045] shadow-sm p-4 flex flex-wrap items-center gap-4">
        <button onClick={() => go("personalization", "background")} className="text-left">
          <p className="text-[14px] font-medium">Background</p>
          <p className="text-[12.5px] opacity-55">Change wallpaper & theme — current: {theme === "dark" ? "Dark" : "Light"} mode</p>
        </button>
        <span className="flex gap-1.5 ml-auto">
          {["light", "dark"].map((m) => (
            <button key={m} onClick={() => setPref("theme", m)} className={`px-3 py-1.5 rounded-[5px] text-[13px] capitalize border ${theme === m ? "text-white border-transparent" : "border-black/[.12] dark:border-white/[.14] bg-white dark:bg-white/[.08]"}`} style={theme === m ? { background: "var(--win-accent,#0067C0)" } : undefined}>{m}</button>
          ))}
        </span>
        <span className="text-[12px] opacity-45 w-full -mt-1">Wallpaper: {wallpaperName(wallpaper)} · open Personalization for the full gallery</span>
      </div>
    </div>
  );
}

/* --------------------------- Bluetooth --------------------------- */
const BT_DEVICES = [
  { icon: Mouse, name: "Bluetooth Mouse M331", sub: "Connected", batt: 76 },
  { icon: Keyboard, name: "Keyboard K380", sub: "Paired", batt: 54 },
  { icon: Smartphone, name: "Rizqi's Phone", sub: "Paired", batt: 88 },
];
export function BluetoothPage() {
  const bluetooth = useStore((s) => s.bluetooth);
  const setPref = useStore((s) => s.setPref);
  const [added, setAdded] = useSpref("btAdded", []);
  const [searching, setSearching] = useState(false);
  const add = () => {
    setSearching(true);
    setTimeout(() => { setSearching(false); setAdded([...added, { name: "Wireless Headphones", sub: "Connected", batt: 92 }]); }, 1400);
  };
  const all = [...BT_DEVICES, ...added];
  return (
    <div>
      <Group className="mb-5">
        <Row icon={Bluetooth} iconColor="#0078D4" title="Bluetooth" sub="Manage Bluetooth devices and settings">
          <Toggle on={bluetooth} onClick={() => setPref("bluetooth", !bluetooth)} />
        </Row>
      </Group>
      <SectionTitle>Devices</SectionTitle>
      <div className="grid sm:grid-cols-2 gap-3 mb-4">
        {all.map((d, i) => (
          <div key={i} className="rounded-[6px] border border-black/[.06] dark:border-white/[.07] bg-white/70 dark:bg-white/[.045] shadow-sm p-4 flex items-center gap-3.5">
            <d.icon size={26} strokeWidth={1.4} className="text-neutral-500 dark:text-neutral-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-[14px] font-medium truncate">{d.name}</p>
              <p className="text-[12.5px] opacity-55">{d.sub}{d.batt ? ` · Battery ${d.batt}%` : ""}</p>
            </div>
          </div>
        ))}
        <button onClick={add} disabled={searching || !bluetooth} className="rounded-[6px] border border-dashed border-black/20 dark:border-white/20 p-4 flex items-center gap-3.5 hover:bg-black/[.03] dark:hover:bg-white/[.05] disabled:opacity-45 text-left">
          {searching ? <Loader2 size={24} className="animate-spin shrink-0" /> : <Plus size={24} className="shrink-0" />}
          <span><span className="block text-[14px] font-medium">{searching ? "Searching for devices…" : "Add device"}</span>
          <span className="block text-[12.5px] opacity-55">{bluetooth ? "Add a Bluetooth device" : "Turn Bluetooth on first"}</span></span>
        </button>
      </div>
      <Group>
        <Row title="Device settings" sub="Bluetooth devices discovery" chevron />
        <Row title="Show notifications to connect using Swift Pair" sub="Connect faster with nearby Bluetooth devices"><Toggle on onClick={() => {}} /></Row>
      </Group>
    </div>
  );
}

/* ---------------------------- Network ---------------------------- */
const NETWORKS = [
  { name: "IndiHome-Ngoro", signal: "Excellent", connected: true },
  { name: "TP-LINK_Tetangga", signal: "Good", connected: false },
  { name: "JombangFreeWiFi", signal: "Fair", connected: false },
];
export function NetworkPage({ go }) {
  const wifi = useStore((s) => s.wifi);
  const airplane = useStore((s) => s.airplane);
  const setPref = useStore((s) => s.setPref);
  const [hotspot, setHotspot] = useSpref("hotspot", false);
  const [metered, setMetered] = useSpref("metered", false);
  const on = wifi && !airplane;
  return (
    <div>
      <Group className="mb-5">
        <Row icon={on ? Wifi : WifiOff} iconColor="#038387" title="Wi-Fi" sub={on ? "Connected, secured" : airplane ? "Off — airplane mode is on" : "Off"} onClick={() => go("wifi")} />
        <Row icon={Plane} iconColor="#69797E" title="Airplane mode" sub="Stop all wireless communication">
          <Toggle on={airplane} onClick={() => setPref("airplane", !airplane)} />
        </Row>
        <Row icon={Radio} iconColor="#D83B01" title="Mobile hotspot" sub="Share your internet connection">
          <Toggle on={hotspot} onClick={() => setHotspot(!hotspot)} />
        </Row>
      </Group>
      <SectionTitle>Status</SectionTitle>
      <Group>
        <Row title="Network profile" sub="Private network — your device is discoverable" chevron />
        <Row title="Metered connection" sub="Limit data usage on this network"><Toggle on={metered} onClick={() => setMetered(!metered)} /></Row>
        <Row title="Data usage" sub="12.4 GB used in the last 30 days" chevron />
        <Row title="Properties" sub="IPv4 192.168.1.12 · DNS 192.168.1.1" chevron />
      </Group>
    </div>
  );
}
export function WifiPage() {
  const wifi = useStore((s) => s.wifi);
  const airplane = useStore((s) => s.airplane);
  const setPref = useStore((s) => s.setPref);
  const [connected, setConnected] = useSpref("wifiNet", "IndiHome-Ngoro");
  const on = wifi && !airplane;
  return (
    <div>
      <Group className="mb-5">
        <Row icon={Wifi} iconColor="#038387" title="Wi-Fi" sub={on ? "On" : "Off"}>
          <Toggle on={wifi} onClick={() => setPref("wifi", !wifi)} />
        </Row>
      </Group>
      {airplane && <p className="text-[13px] px-3 py-2.5 rounded-[5px] bg-[#FFF4CE] text-[#5C4400] mb-4">Airplane mode is on — Wi-Fi is unavailable until you turn it off in Network & internet.</p>}
      <SectionTitle>Available networks</SectionTitle>
      <Group>
        {NETWORKS.map((n) => {
          const isC = on && connected === n.name;
          return (
            <Row key={n.name} icon={Wifi} iconColor={isC ? "#107C10" : "#69797E"} title={n.name}
              sub={isC ? "Connected, secured" : `Secured · Signal ${n.signal}`}
              onClick={() => on && setConnected(n.name)}>
              {isC && <Check size={16} className="text-[#107C10]" />}
            </Row>
          );
        })}
      </Group>
      <p className="text-[12.5px] opacity-50 mt-4">Turning Wi-Fi off here also updates the system tray and Quick Settings — it's the same switch.</p>
    </div>
  );
}

/* ------------------------------ Apps ------------------------------ */
const APP_SIZES = { explorer: "18.2 MB", edge: "412 MB", store: "96.4 MB", settings: "24.8 MB", terminal: "12.1 MB", notepad: "3.4 MB", calculator: "2.1 MB", photos: "58.6 MB", about: "1.2 MB", recyclebin: "0.4 MB" };
export function AppsPage() {
  const installed = useStore((s) => s.installed);
  const uninstallApp = useStore((s) => s.uninstallApp);
  const [tab, setTab] = useSpref("appsTab", "installed");
  return (
    <div>
      <div className="flex gap-1.5 mb-4">
        {[["installed", "Installed apps"], ["advanced", "Advanced app settings"], ["startup", "Startup"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`px-3.5 py-1.5 rounded-full text-[13.5px] border ${tab === id ? "text-white border-transparent" : "border-black/[.12] dark:border-white/[.14] bg-white/60 dark:bg-white/[.06]"}`} style={tab === id ? { background: "var(--win-accent,#0067C0)" } : undefined}>{label}</button>
        ))}
      </div>
      {tab === "installed" && (
        <Group>
          {APPS.map((a) => (
            <Row key={a.id} title={a.name} sub={`${APP_SIZES[a.id] || "—"} · Microsoft Corporation`}>
              <AppIcon id={a.icon} size={30} />
            </Row>
          ))}
          {installed.map((id) => {
            const c = STORE_CATALOG.find((x) => x.id === id); if (!c) return null;
            return (
              <Row key={id} title={c.name} sub={`Installed from Microsoft Store · ${c.cat}`}>
                <span className="flex items-center gap-2.5">
                  {c.icon ? <AppIcon id={c.icon} size={30} /> : <span className="w-[30px] h-[30px] rounded flex items-center justify-center text-white text-[13px] font-bold" style={{ background: c.color }}>{c.name[0]}</span>}
                  <button onClick={() => uninstallApp(id)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-[5px] text-[12.5px] bg-black/[.05] dark:bg-white/[.09] hover:bg-[#E81123] hover:text-white transition-colors"><Trash2 size={13} />Uninstall</button>
                </span>
              </Row>
            );
          })}
        </Group>
      )}
      {tab === "advanced" && (
        <Group>
          <AdvancedRows />
        </Group>
      )}
      {tab === "startup" && (
        <Group>
          {[["Microsoft Edge", true], ["Spotify", true], ["OneDrive", false], ["Windows Terminal", false]].map(([n, d]) => (
            <StartupRow key={n} name={n} def={d} />
          ))}
        </Group>
      )}
      <p className="text-[12.5px] opacity-50 mt-4">{APPS.length + installed.length} apps installed · Uninstall works for apps installed from the Microsoft Store in this portfolio.</p>
    </div>
  );
}
function AdvancedRows() {
  const [share, setShare] = useSpref("appsShare", true);
  const [archive, setArchive] = useSpref("appsArchive", false);
  return (<>
    <Row title="Share across devices" sub="Let apps share data with your other devices"><Toggle on={share} onClick={() => setShare(!share)} /></Row>
    <Row title="Archive apps" sub="Automatically archive apps you don't use often"><Toggle on={archive} onClick={() => setArchive(!archive)} /></Row>
    <Row title="Choose where to get apps" sub="The Microsoft Store only (Recommended)" chevron />
  </>);
}
function StartupRow({ name, def: d }) {
  const [on, setOn] = useSpref(`startup:${name}`, d);
  return <Row title={name} sub={on ? "On — starts at sign-in" : "Off"}><Toggle on={on} onClick={() => setOn(!on)} /></Row>;
}

/* ---------------------------- Accounts ---------------------------- */
export function AccountsPage() {
  const [hello, setHello] = useSpref("helloFace", true);
  const [pin, setPin] = useSpref("pinSet", true);
  const [sync, setSync] = useSpref("accSync", true);
  return (
    <div>
      <div className="flex items-center gap-4 mb-6 px-1">
        <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#0067C0] to-[#4CC2FF] text-white flex items-center justify-center font-semibold text-3xl shrink-0">R</div>
        <div>
          <p className="text-xl font-semibold leading-tight">Rizqi</p>
          <p className="text-[13.5px] opacity-60">rizqi@example.com</p>
          <p className="text-[13.5px] opacity-60">Microsoft account · Administrator</p>
        </div>
      </div>
      <SectionTitle>Account settings</SectionTitle>
      <Group>
        <Row icon="user" title="Your info" sub="Profile photo, account name" chevron />
        <Row icon={Fingerprint} iconColor="#8764B8" title="Sign-in options" sub="Windows Hello, PIN, password" chevron />
        <Row icon={Cloud} iconColor="#0078D4" title="Windows backup" sub="Back up your files, apps, and preferences">
          <Toggle on={sync} onClick={() => setSync(!sync)} />
        </Row>
        <Row icon={Globe} iconColor="#038387" title="Email & accounts" sub="Accounts used by email, calendar, and contacts" chevron />
      </Group>
      <SectionTitle>Sign-in options</SectionTitle>
      <Group>
        <Row title="Windows Hello Face" sub={hello ? "Set up · Sign in with your face" : "Off"}>
          <Toggle on={hello} onClick={() => setHello(!hello)} />
        </Row>
        <Row title="PIN (Windows Hello)" sub={pin ? "A PIN is set — used on this device's sign-in screen" : "Not set"}>
          <Toggle on={pin} onClick={() => setPin(!pin)} />
        </Row>
        <Row title="Require sign-in" sub="When PC wakes from sleep" chevron />
      </Group>
    </div>
  );
}

/* --------------------- Time & language / Gaming etc --------------------- */
export function TimeLanguagePage() {
  const [autoTime, setAutoTime] = useSpref("autoTime", true);
  const [autoZone, setAutoZone] = useSpref("autoZone", true);
  const [lang, setLang] = useSpref("language", "English (United States)");
  const [region, setRegion] = useSpref("region", "Indonesia");
  return (
    <div>
      <div className="mb-5 px-1">
        <p className="text-[26px] font-light leading-tight">{dayjs().format("HH:mm:ss")}</p>
        <p className="text-[13.5px] opacity-60">{dayjs().format("dddd, MMMM D, YYYY")} · (UTC+07:00) Bangkok, Hanoi, Jakarta</p>
      </div>
      <Group>
        <Row title="Set time automatically"><Toggle on={autoTime} onClick={() => setAutoTime(!autoTime)} /></Row>
        <Row title="Set time zone automatically"><Toggle on={autoZone} onClick={() => setAutoZone(!autoZone)} /></Row>
        <Row title="Windows display language"><Select value={lang} onChange={setLang} options={["English (United States)", "Bahasa Indonesia", "English (United Kingdom)"]} /></Row>
        <Row title="Country or region"><Select value={region} onChange={setRegion} options={["Indonesia", "United States", "Singapore"]} /></Row>
        <Row icon={Type} iconColor="#4F6BED" title="Typing" sub="Autocorrect, text suggestions, keyboard" chevron />
      </Group>
    </div>
  );
}

export function GamingPage() {
  const [bar, setBar] = useSpref("gameBar", true);
  const [mode, setMode] = useSpref("gameMode", true);
  const [captures, setCaptures] = useSpref("captures", true);
  return (
    <div>
      <Group>
        <Row icon={Gamepad2} iconColor="#107C10" title="Xbox Game Bar" sub="Open Game Bar using the controller button">
          <Toggle on={bar} onClick={() => setBar(!bar)} />
        </Row>
        <Row icon={Captions} iconColor="#69797E" title="Captures" sub="Save screenshots and game clips">
          <Toggle on={captures} onClick={() => setCaptures(!captures)} />
        </Row>
        <Row title="Game Mode" sub="Optimize your PC for play by turning things off in the background">
          <Toggle on={mode} onClick={() => setMode(!mode)} />
        </Row>
        <Row title="Graphics" sub="GPU preferences per app · NVIDIA GeForce RTX 3060" chevron />
      </Group>
    </div>
  );
}

export function AccessibilityPage() {
  const [textSize, setTextSize] = useSpref("textSize", 0);
  const [magnifier, setMagnifier] = useSpref("magnifier", false);
  const [narrator, setNarrator] = useSpref("narrator", false);
  const [contrast, setContrast] = useSpref("contrastTheme", "None");
  const [cursor, setCursor] = useSpref("textCursor", false);
  return (
    <div>
      <SectionTitle>Vision</SectionTitle>
      <Group>
        <Row icon={Type} iconColor="#0067C0" title="Text size" sub="Make text bigger across Windows and apps">
          <span className="flex items-center gap-2"><span className="text-[11px]">A</span>
            <input type="range" min={0} max={4} value={textSize} onChange={(e) => setTextSize(Number(e.target.value))} className="w-32" style={{ accentColor: "var(--win-accent,#0067C0)" }} />
            <span className="text-[17px] leading-none">A</span></span>
        </Row>
        <Row icon={Eye} iconColor="#8764B8" title="Magnifier" sub="Zoom in on your screen">
          <Toggle on={magnifier} onClick={() => setMagnifier(!magnifier)} />
        </Row>
        <Row title="Contrast themes" sub="Color themes for low vision">
          <Select value={contrast} onChange={setContrast} options={["None", "Aquatic", "Desert", "Dusk", "Night sky"]} />
        </Row>
        <Row title="Text cursor" sub="Thicker, easier-to-find text cursor indicator">
          <Toggle on={cursor} onClick={() => setCursor(!cursor)} />
        </Row>
      </Group>
      <SectionTitle>Hearing</SectionTitle>
      <Group>
        <Row title="Narrator" sub="Screen reader for blind and low-vision users">
          <Toggle on={narrator} onClick={() => setNarrator(!narrator)} />
        </Row>
        <Row icon={Captions} iconColor="#038387" title="Live captions" sub="Automatically transcribe speech to text" chevron />
      </Group>
    </div>
  );
}

export function PrivacyPage() {
  const [find, setFind] = useSpref("findDevice", true);
  const [diag, setDiag] = useSpref("diagData", "Required only");
  const [ads, setAds] = useSpref("adId", true);
  const [location, setLocation] = useSpref("locationSvc", true);
  return (
    <div>
      <SectionTitle>Security</SectionTitle>
      <Group>
        <Row icon="defender" title="Windows Security" sub="Virus & threat protection, firewall, device security" chevron />
        <Row icon={MapPin} iconColor="#D83B01" title="Find my device" sub="Locate this PC if it's lost">
          <Toggle on={find} onClick={() => setFind(!find)} />
        </Row>
      </Group>
      <SectionTitle>Windows permissions</SectionTitle>
      <Group>
        <Row title="Diagnostics & feedback" sub="Diagnostic data sent to Microsoft">
          <Select value={diag} onChange={setDiag} options={["Required only", "Required plus optional"]} />
        </Row>
        <Row title="Advertising ID" sub="Let apps use my advertising ID for personalized ads">
          <Toggle on={ads} onClick={() => setAds(!ads)} />
        </Row>
        <Row title="Location services" sub="Let Windows and apps request your location">
          <Toggle on={location} onClick={() => setLocation(!location)} />
        </Row>
        <Row icon={History} iconColor="#69797E" title="Activity history" sub="Keep track of what you do on this device" chevron />
      </Group>
    </div>
  );
}

/* --------------------------- Windows Update --------------------------- */
export function WindowsUpdatePage() {
  const [state, setState] = useSpref("wuState", "upToDate");
  const [last, setLast] = useSpref("wuLast", "Today, 09:14");
  const [pause, setPause] = useSpref("wuPause", false);
  const [active, setActive] = useSpref("wuActive", true);
  const [checking, setChecking] = useState(false);
  const check = () => {
    setChecking(true);
    setTimeout(() => { setChecking(false); setState("upToDate"); setLast(`Today, ${dayjs().format("HH:mm")}`); }, 2200);
  };
  return (
    <div>
      <div className="flex items-start gap-4 mb-6 px-1">
        <span className="w-12 h-12 rounded-full bg-[#0067C0]/10 flex items-center justify-center shrink-0">
          {checking ? <Loader2 size={24} className="animate-spin text-[#0067C0]" /> : <Check size={24} className="text-[#107C10]" />}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-xl font-semibold leading-tight">{checking ? "Checking for updates…" : "You're up to date"}</p>
          <p className="text-[13px] opacity-60 mt-0.5">Last checked: {last}</p>
        </div>
        <button onClick={check} disabled={checking} className="px-4 py-2 rounded-[5px] text-white text-[13.5px] font-medium shadow-sm disabled:opacity-60 shrink-0" style={{ background: "var(--win-accent,#0067C0)" }}>
          Check for updates
        </button>
      </div>
      <Group>
        <Row title="Pause updates" sub={pause ? "Paused for 1 week" : "Get the latest updates as soon as they're available"}>
          <Toggle on={pause} onClick={() => setPause(!pause)} />
        </Row>
        <Row icon={History} iconColor="#69797E" title="Update history" sub="See what's been installed" chevron />
        <Row title="Active hours" sub="Automatically adjust based on your activity">
          <Toggle on={active} onClick={() => setActive(!active)} />
        </Row>
        <Row title="Advanced options" sub="Notify to schedule restart, optional updates" chevron />
      </Group>
      <SectionTitle>Update history</SectionTitle>
      <Group>
        {[
          ["2026-12 Cumulative Update for Windows 11 Version 24H2 (KB5048667)", "Successfully installed on 12/5/2026"],
          ["Windows Malicious Software Removal Tool x64", "Successfully installed on 12/3/2026"],
          ["NVIDIA Display Driver Update 32.0.15.6094", "Successfully installed on 11/28/2026"],
        ].map(([t, d]) => <Row key={t} title={t} sub={d} />)}
      </Group>
      <p className="text-[12.5px] opacity-50 mt-4">Feature updates: Windows 11, version 24H2 — this device is on the latest version.</p>
    </div>
  );
}
