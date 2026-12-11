"use client";
import { useEffect, useState } from "react";
import {
  Monitor, Volume2, Bell, Crosshair, BatteryFull, HardDrive, Share2, Layers,
  KeyRound, Wrench, RotateCcw, Projector, MonitorSmartphone, ClipboardList, Info,
  Moon, Copy, Check, RefreshCw,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { Group, Row, Toggle, Select, Slider, SectionTitle, DeviceCard, useSpref } from "./ui";

export const SYSTEM_ROWS = [
  { sub: "display", icon: Monitor, color: "#4C6FFF", title: "Display", desc: "Monitors, brightness, night light, display profile" },
  { sub: "sound", icon: Volume2, color: "#038387", title: "Sound", desc: "Volume levels, output, input, sound devices" },
  { sub: "notifications", icon: Bell, color: "#D83B01", title: "Notifications", desc: "Alerts from apps and system, do not disturb" },
  { sub: "focus", icon: Crosshair, color: "#8764B8", title: "Focus", desc: "Reduce distractions and mute notifications" },
  { sub: "power", icon: BatteryFull, color: "#107C10", title: "Power & battery", desc: "Screen and sleep, battery usage, battery saver" },
  { sub: "storage", icon: HardDrive, color: "#0067C0", title: "Storage", desc: "Storage space, drives, configuration rules" },
  { sub: "nearby", icon: Share2, color: "#038387", title: "Nearby sharing", desc: "Share files with nearby devices" },
  { sub: "multitasking", icon: Layers, color: "#4F6BED", title: "Multitasking", desc: "Snap windows, desktops, task switching" },
  { sub: "activation", icon: KeyRound, color: "#986F0B", title: "Activation", desc: "Activation state, subscriptions, product key" },
  { sub: "troubleshoot", icon: Wrench, color: "#69797E", title: "Troubleshoot", desc: "Recommended troubleshooters, preferences, history" },
  { sub: "recovery", icon: RotateCcw, color: "#0067C0", title: "Recovery", desc: "Reset, advanced startup, go back" },
  { sub: "projecting", icon: Projector, color: "#8764B8", title: "Projecting to this PC", desc: "Permissions, pairing PIN, power settings" },
  { sub: "remotedesktop", icon: MonitorSmartphone, color: "#0078D4", title: "Remote Desktop", desc: "Remote Desktop users, connection permissions" },
  { sub: "clipboard", icon: ClipboardList, color: "#D83B01", title: "Clipboard", desc: "Cut and copy history, sync, clear" },
  { sub: "about", icon: Info, color: "#0067C0", title: "About", desc: "Device specifications, rename PC, Windows specifications" },
];

export function SystemPage({ go }) {
  return (
    <div>
      <div className="mb-5"><DeviceCard /></div>
      <Group>
        {SYSTEM_ROWS.map((r) => (
          <Row key={r.sub} icon={r.icon} iconColor={r.color} title={r.title} sub={r.desc} onClick={() => go(r.sub)} />
        ))}
      </Group>
    </div>
  );
}

export function DisplayPage() {
  const brightness = useStore((s) => s.brightness);
  const setPref = useStore((s) => s.setPref);
  const nightLight = useStore((s) => s.nightLight);
  const [scale, setScale] = useSpref("scale", "125%");
  const [res, setRes] = useSpref("resolution", "1920 × 1080 (Recommended)");
  const [refresh, setRefresh] = useSpref("refreshRate", "60 Hz");
  const [hdr, setHdr] = useSpref("hdr", false);
  return (
    <div>
      <SectionTitle>Brightness & color</SectionTitle>
      <Group>
        <Row icon={Monitor} iconColor="#4C6FFF" title="Brightness" sub="Adjust the brightness of the built-in display">
          <span className="text-[13px] opacity-60 w-9 text-right">{brightness}%</span>
          <Slider value={brightness} onChange={(v) => setPref("brightness", v)} min={40} max={100} />
        </Row>
        <Row icon={Moon} iconColor="#FF8C00" title="Night light" sub={nightLight ? "On — your screen shows warmer colors" : "Off"}>
          <Toggle on={nightLight} onClick={() => setPref("nightLight", !nightLight)} />
        </Row>
        <Row icon={Monitor} iconColor="#8764B8" title="HDR" sub="More about HDR">
          <Toggle on={hdr} onClick={() => setHdr(!hdr)} />
        </Row>
      </Group>
      <SectionTitle>Scale & layout</SectionTitle>
      <Group>
        <Row title="Scale" sub="Change the size of text, apps, and other items">
          <Select value={scale} onChange={setScale} options={["100%", "125%", "150%", "175%"]} />
        </Row>
        <Row title="Display resolution" sub="Adjust the resolution to fit your display">
          <Select value={res} onChange={setRes} options={["1920 × 1080 (Recommended)", "1600 × 900", "1366 × 768", "1280 × 720"]} />
        </Row>
        <Row title="Refresh rate" sub="A higher rate gives smoother motion">
          <Select value={refresh} onChange={setRefresh} options={["60 Hz", "75 Hz", "120 Hz", "144 Hz"]} />
        </Row>
      </Group>
      <p className="text-[12.5px] opacity-50 mt-4">Display 1 · Internal Display · Connected to NVIDIA GeForce RTX 3060</p>
    </div>
  );
}

export function SoundPage() {
  const volume = useStore((s) => s.volume);
  const setPref = useStore((s) => s.setPref);
  const [input, setInput] = useSpref("inputVol", 72);
  const [output, setOutput] = useSpref("outputDevice", "Speakers (Realtek Audio)");
  const [mono, setMono] = useSpref("monoAudio", false);
  return (
    <div>
      <SectionTitle>Output</SectionTitle>
      <Group>
        <Row icon={Volume2} iconColor="#038387" title="Choose where to play sound">
          <Select value={output} onChange={setOutput} options={["Speakers (Realtek Audio)", "Headphones (Bluetooth)", "HDMI Monitor"]} />
        </Row>
        <Row title="Volume" sub="Adjust output volume">
          <span className="text-[13px] opacity-60 w-9 text-right">{volume}</span>
          <Slider value={volume} onChange={(v) => setPref("volume", v)} />
        </Row>
        <Row title="Mono audio" sub="Combine left and right audio channels">
          <Toggle on={mono} onClick={() => setMono(!mono)} />
        </Row>
      </Group>
      <SectionTitle>Input</SectionTitle>
      <Group>
        <Row title="Microphone volume" sub="Microphone Array (Realtek Audio)">
          <span className="text-[13px] opacity-60 w-9 text-right">{input}</span>
          <Slider value={input} onChange={setInput} />
        </Row>
      </Group>
    </div>
  );
}

export function useBattery() {
  const [bat, setBat] = useState({ level: 87, charging: false });
  useEffect(() => {
    let b;
    if (navigator.getBattery) navigator.getBattery().then((x) => { b = x; const up = () => setBat({ level: Math.round(x.level * 100), charging: x.charging }); up(); x.addEventListener("levelchange", up); }).catch(() => {});
    return () => {};
  }, []);
  return bat;
}

export function PowerPage() {
  const bat = useBattery();
  const [saver, setSaver] = useSpref("batterySaver", false);
  const [screenOff, setScreenOff] = useSpref("screenOff", "5 minutes");
  const [sleep, setSleep] = useSpref("sleepAfter", "15 minutes");
  const [mode, setMode] = useSpref("powerMode", "Balanced");
  return (
    <div>
      <div className="flex items-center gap-5 mb-5 px-1">
        <div className="relative w-[92px] h-[34px] rounded-[5px] border-2 border-neutral-400 dark:border-neutral-500">
          <div className={`h-full rounded-[2px] ${saver ? "bg-[#FF8C00]" : "bg-[#107C10]"}`} style={{ width: `${bat.level}%` }} />
          <span className="absolute -right-[9px] top-1/2 -translate-y-1/2 w-[5px] h-3.5 bg-neutral-400 dark:bg-neutral-500 rounded-r" />
        </div>
        <div>
          <p className="text-xl font-semibold">{bat.level}%</p>
          <p className="text-[13px] opacity-60">{bat.charging ? "Charging" : saver ? "Battery saver on" : "Estimated time remaining: 4h 12min"}</p>
        </div>
      </div>
      <SectionTitle>Power</SectionTitle>
      <Group>
        <Row title="Screen" sub="Turn my screen off after">
          <Select value={screenOff} onChange={setScreenOff} options={["1 minute", "3 minutes", "5 minutes", "10 minutes", "Never"]} />
        </Row>
        <Row title="Sleep" sub="Make my device sleep after">
          <Select value={sleep} onChange={setSleep} options={["5 minutes", "15 minutes", "30 minutes", "1 hour", "Never"]} />
        </Row>
        <Row title="Power mode" sub="Optimize your device based on power use and performance">
          <Select value={mode} onChange={setMode} options={["Best power efficiency", "Balanced", "Best performance"]} />
        </Row>
      </Group>
      <SectionTitle>Battery</SectionTitle>
      <Group>
        <Row icon={BatteryFull} iconColor="#107C10" title="Battery saver" sub="Extends battery life by limiting background activity">
          <Toggle on={saver} onClick={() => setSaver(!saver)} />
        </Row>
        <Row title="Battery usage" sub="Microsoft Edge 34% · Settings 12% · Terminal 6% in the last 24 hours" chevron />
      </Group>
    </div>
  );
}

export function StoragePage() {
  const parts = [
    { label: "Apps & features", gb: 118, color: "#0067C0" },
    { label: "Documents", gb: 46, color: "#107C10" },
    { label: "Pictures", gb: 32, color: "#8764B8" },
    { label: "System & reserved", gb: 58, color: "#986F0B" },
    { label: "Other", gb: 21, color: "#69797E" },
  ];
  const used = parts.reduce((a, p) => a + p.gb, 0);
  const total = 512;
  return (
    <div>
      <div className="mb-2 flex items-end justify-between">
        <p className="text-[15px] font-medium">Local Disk (C:)</p>
        <p className="text-[13px] opacity-60">{used} GB used of {total} GB</p>
      </div>
      <div className="flex h-[18px] rounded overflow-hidden border border-black/10 dark:border-white/10 mb-5">
        {parts.map((p) => <div key={p.label} style={{ width: `${(p.gb / total) * 100}%`, background: p.color }} title={p.label} />)}
        <div className="flex-1 bg-black/[.06] dark:bg-white/[.08]" />
      </div>
      <Group>
        {parts.map((p) => (
          <Row key={p.label} title={p.label} sub={`${p.gb}.0 GB`}>
            <span className="w-3.5 h-3.5 rounded-sm shrink-0" style={{ background: p.color }} />
          </Row>
        ))}
        <Row title="Free space" sub={`${total - used}.0 GB available`} />
      </Group>
      <SectionTitle>Storage management</SectionTitle>
      <Group>
        <StorageSenseRow />
      </Group>
    </div>
  );
}
function StorageSenseRow() {
  const [sense, setSense] = useSpref("storageSense", true);
  return <Row title="Storage Sense" sub="Automatically free up space, delete temporary files, and recycle old content"><Toggle on={sense} onClick={() => setSense(!sense)} /></Row>;
}

export function AboutPage() {
  const deviceName = useStore((s) => s.deviceName);
  const setPref = useStore((s) => s.setPref);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(deviceName);
  const [copied, setCopied] = useState(false);
  const deviceSpecs = [
    ["Device name", deviceName], ["Processor", "Intel Core i5-12400F @ 2.50 GHz"],
    ["Installed RAM", "16.0 GB (15.8 GB usable)"], ["Device ID", "R1ZQ1-2026-WIN11-PORTFOLIO-0001"],
    ["Product ID", "00330-80000-00000-AA902"], ["System type", "64-bit operating system, x64-based processor"],
    ["Pen and touch", "No pen or touch input is available for this display"],
  ];
  const winSpecs = [
    ["Edition", "Windows 11 Pro"], ["Version", "24H2"], ["Installed on", "12/7/2026"],
    ["OS build", "26100.1"], ["Experience", "Windows Feature Experience Pack 1000.26100.1.0"],
  ];
  const copyAll = () => {
    const text = [...deviceSpecs, ...winSpecs].map(([k, v]) => `${k}: ${v}`).join("\n");
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true); setTimeout(() => setCopied(false), 1600);
  };
  const Specs = ({ rows }) => (
    <div className="px-4 py-2">
      {rows.map(([k, v]) => (
        <div key={k} className="flex gap-4 py-[5px] text-[13.5px]">
          <span className="w-32 shrink-0 opacity-60">{k}</span><span className="min-w-0">{v}</span>
        </div>
      ))}
    </div>
  );
  return (
    <div>
      <div className="flex items-center gap-4 mb-1">
        <img src="/icons/thispc.svg" alt="" className="w-14 h-14" />
        <div>
          <p className="text-lg font-semibold leading-tight">{deviceName}</p>
          <p className="text-[13px] opacity-60">Portfolio PC</p>
          {renaming ? (
            <span className="flex gap-1.5 mt-1">
              <input autoFocus value={name} onChange={(e) => setName(e.target.value.toUpperCase().slice(0, 15))}
                className="px-2 py-1 text-[13px] rounded bg-white dark:bg-white/[.08] border border-black/15 dark:border-white/15 outline-none w-44" />
              <button onClick={() => { if (name.trim()) setPref("deviceName", name.trim()); setRenaming(false); }} className="px-2.5 py-1 text-[13px] rounded text-white" style={{ background: "var(--win-accent,#0067C0)" }}>Save</button>
              <button onClick={() => setRenaming(false)} className="px-2.5 py-1 text-[13px] rounded bg-black/[.05] dark:bg-white/[.1]">Cancel</button>
            </span>
          ) : (
            <button onClick={() => { setName(deviceName); setRenaming(true); }} className="text-[13px] mt-0.5 hover:underline" style={{ color: "var(--win-accent,#0067C0)" }}>Rename this PC</button>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between mt-5 mb-2">
        <h2 className="text-[15px] font-semibold">Device specifications</h2>
        <button onClick={copyAll} className="flex items-center gap-1.5 px-3 py-1.5 rounded-[5px] bg-white dark:bg-white/[.08] border border-black/[.1] dark:border-white/[.12] text-[13px] shadow-sm hover:bg-black/[.03] dark:hover:bg-white/[.12]">
          {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}{copied ? "Copied" : "Copy"}
        </button>
      </div>
      <Group><Specs rows={deviceSpecs} /></Group>
      <SectionTitle>Windows specifications</SectionTitle>
      <Group><Specs rows={winSpecs} /></Group>
      <p className="text-[12.5px] opacity-50 mt-5 leading-relaxed">
        © Microsoft Corporation. All rights reserved. This is a fan-made portfolio simulation by Rizqi — not a real Windows installation.<br />
        Icon credits: app icons from win11React (CC0-1.0), converted to SVG · github.com/blueedgetechno/win11React
      </p>
    </div>
  );
}

/* Generic but real-looking detail pages for the remaining System rows */
export function SystemGenericPage({ sub }) {
  const row = SYSTEM_ROWS.find((r) => r.sub === sub);
  const [a, setA] = useSpref(`sys:${sub}:a`, true);
  const [b, setB] = useSpref(`sys:${sub}:b`, false);
  const [c, setC] = useSpref(`sys:${sub}:c`, "Automatic (Recommended)");
  if (!row) return null;
  const extras = {
    notifications: [["Get notifications from apps and other senders", a, setA], ["Do not disturb", b, setB]],
    focus: [["Focus", a, setA], ["Automatic rules — during these hours", b, setB]],
    nearby: [["Share with nearby devices using Bluetooth and Wi-Fi", a, setA], ["Save files I receive to Downloads", b, setB]],
    multitasking: [["Snap windows", a, setA], ["Show snap layouts when I hover over a window's maximize button", b, setB]],
    clipboard: [["Clipboard history", a, setA], ["Sync across devices", b, setB]],
    remotedesktop: [["Remote Desktop", a, setA], ["Require Network Level Authentication", b, setB]],
    activation: [["Windows is activated with a digital license", a, setA], ["Link license to Microsoft account", b, setB]],
    projecting: [["Some Windows and Android devices can project to this PC", a, setA], ["Require PIN for pairing", b, setB]],
  };
  const toggles = extras[sub] || [[`${row.title} is turned on`, a, setA], ["Recommended setting", b, setB]];
  return (
    <div>
      <p className="text-[13.5px] opacity-60 mb-4">{row.desc}</p>
      <Group>
        {toggles.map(([label, val, set]) => (
          <Row key={label} title={label}><Toggle on={val} onClick={() => set(!val)} /></Row>
        ))}
        <Row title="Related setting" sub="Managed automatically by Windows">
          <Select value={c} onChange={setC} options={["Automatic (Recommended)", "On", "Off"]} />
        </Row>
      </Group>
      {sub === "recovery" && (
        <><SectionTitle>Recovery options</SectionTitle>
        <Group>
          <Row title="Reset this PC" sub="Choose to keep or remove your personal files, then reinstall Windows" chevron />
          <Row title="Advanced startup" sub="Restart your device to change startup settings, including starting from a disc or USB drive" chevron />
        </Group></>
      )}
      {sub === "troubleshoot" && (
        <><SectionTitle>Recommended troubleshooters</SectionTitle>
        <Group>
          <Row title="Internet Connections" sub="Find and fix problems with connecting to the internet" chevron />
          <Row title="Windows Update" sub="Find and fix problems with Windows Update" chevron />
          <Row title="Playing Audio" sub="Find and fix problems with playing sound" chevron />
        </Group></>
      )}
      {sub === "activation" && (
        <p className="flex items-center gap-2 text-[13px] mt-4 opacity-70"><RefreshCw size={14} /> Activation state: Active — Windows 11 Pro</p>
      )}
    </div>
  );
}
