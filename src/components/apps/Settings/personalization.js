"use client";
import {
  Image as ImageIcon, Droplet, LayoutTemplate, Lock, Play, AlignCenterHorizontal,
  Type, Gauge, Check,
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { WALLPAPERS, wallpaperName, resolvedWallpaperId } from "@/constants/data";
import { Group, Row, Toggle, Select, SectionTitle, WallpaperArt, useSpref } from "./ui";

export const PERS_ROWS = [
  { sub: "background", icon: ImageIcon, color: "#0067C0", title: "Background", desc: "Background image, color, slideshow" },
  { sub: "colors", icon: Droplet, color: "#8764B8", title: "Colors", desc: "Accent color, transparency effects, color theme" },
  { sub: "themes", icon: LayoutTemplate, color: "#D83B01", title: "Themes", desc: "Install, create, manage themes" },
  { sub: "lockscreen", icon: Lock, color: "#4C6FFF", title: "Lock screen", desc: "Lock screen images, notifications, and status" },
  { sub: "start", icon: Play, color: "#107C10", title: "Start", desc: "Recent apps and items, folders" },
  { sub: "taskbar", icon: AlignCenterHorizontal, color: "#038387", title: "Taskbar", desc: "Taskbar behaviors, system pins, alignment" },
  { sub: "fonts", icon: Type, color: "#69797E", title: "Fonts", desc: "Install, manage fonts" },
  { sub: "deviceusage", icon: Gauge, color: "#986F0B", title: "Device usage", desc: "See how you plan to use your device" },
];

const ACCENTS = ["#0067C0", "#4C6FFF", "#744DA9", "#8764B8", "#E81123", "#D83B01", "#FF8C00", "#986F0B", "#107C10", "#038387", "#0099BC", "#C239B3"];

export function PersonalizationPage({ go }) {
  const wallpaper = useStore((s) => s.wallpaper);
  const setPref = useStore((s) => s.setPref);
  const theme = useStore((s) => s.theme);
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-5 mb-6">
        <WallpaperArt id={resolvedWallpaperId(wallpaper, theme)} className="w-full sm:w-[300px] h-[170px] rounded-md shadow border border-black/10 shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-medium mb-2">Select a theme to apply</p>
          <div className="grid grid-cols-4 gap-2 max-w-[380px]">
            {WALLPAPERS.map((w) => (
              <button key={w.id} onClick={() => setPref("wallpaper", w.id)} title={w.name}
                className={`rounded-[5px] overflow-hidden border-2 transition ${wallpaper === w.id ? "shadow" : "border-transparent hover:border-black/20"}`}
                style={wallpaper === w.id ? { borderColor: "var(--win-accent,#0067C0)" } : undefined}>
                <WallpaperArt id={w.id} className="h-[52px]" />
              </button>
            ))}
            <button onClick={() => setPref("theme", theme === "dark" ? "light" : "dark")} title="Toggle light / dark"
              className="rounded-[5px] h-[52px] border-2 border-transparent flex flex-col items-center justify-center text-[11px] font-medium text-white" style={{ background: "linear-gradient(120deg,#202020 50%,#F3F3F3 50%)" }}>
              <span className="bg-black/45 px-1.5 py-0.5 rounded">{theme === "dark" ? "Dark" : "Light"}</span>
            </button>
          </div>
          <p className="text-[12.5px] opacity-55 mt-2">Current theme: {wallpaperName(wallpaper)} · {theme === "dark" ? "Dark" : "Light"} mode</p>
        </div>
      </div>
      <Group>
        {PERS_ROWS.map((r) => (
          <Row key={r.sub} icon={r.icon} iconColor={r.color} title={r.title} sub={r.desc} onClick={() => go(r.sub)} />
        ))}
      </Group>
    </div>
  );
}

export function BackgroundPage() {
  const wallpaper = useStore((s) => s.wallpaper);
  const theme = useStore((s) => s.theme);
  const setPref = useStore((s) => s.setPref);
  const [fit, setFit] = useSpref("bgFit", "Fill");
  return (
    <div>
      <WallpaperArt id={resolvedWallpaperId(wallpaper, theme)} className="w-full max-w-[420px] h-[210px] rounded-md shadow border border-black/10 mb-5" />
      <SectionTitle>Recent images</SectionTitle>
      <div className="flex gap-2 mb-2 flex-wrap">
        {WALLPAPERS.map((w) => (
          <button key={w.id} onClick={() => setPref("wallpaper", w.id)} title={w.name} className="relative rounded-[5px] overflow-hidden border-2"
            style={{ borderColor: wallpaper === w.id ? "var(--win-accent,#0067C0)" : "transparent" }}>
            <WallpaperArt id={w.id} className="w-[104px] h-[64px]" />
            {wallpaper === w.id && <span className="absolute top-1 right-1 w-4.5 w-[18px] h-[18px] rounded-full text-white flex items-center justify-center" style={{ background: "var(--win-accent,#0067C0)" }}><Check size={11} /></span>}
          </button>
        ))}
      </div>
      <p className="text-[13px] opacity-60 mb-5">{wallpaperName(wallpaper)}{wallpaper === "auto" ? ` — follows your ${theme === "dark" ? "Dark" : "Light"} theme` : ""} — applied to the desktop and lock screen</p>
      <Group>
        <Row title="Personalize your background" sub="Picture">
          <Select value={fit} onChange={setFit} options={["Fill", "Fit", "Stretch", "Tile", "Center", "Span"]} />
        </Row>
      </Group>
    </div>
  );
}

export function ColorsPage() {
  const theme = useStore((s) => s.theme);
  const accent = useStore((s) => s.accent);
  const transparency = useStore((s) => s.transparency);
  const setPref = useStore((s) => s.setPref);
  const [showOn, setShowOn] = useSpref("accentOnTitle", false);
  return (
    <div>
      <Group>
        <Row icon={Droplet} iconColor="#8764B8" title="Mode" sub="Choose your default Windows mode">
          <span className="flex gap-1.5">
            {["light", "dark"].map((m) => (
              <button key={m} onClick={() => setPref("theme", m)}
                className={`px-3.5 py-1.5 rounded-[5px] text-[13.5px] capitalize border ${theme === m ? "text-white border-transparent" : "bg-white dark:bg-white/[.08] border-black/[.12] dark:border-white/[.14]"}`}
                style={theme === m ? { background: accent } : undefined}>{m}</button>
            ))}
          </span>
        </Row>
        <Row title="Transparency effects" sub="Windows and surfaces appear translucent">
          <Toggle on={transparency} onClick={() => setPref("transparency", !transparency)} />
        </Row>
      </Group>
      <SectionTitle>Accent color</SectionTitle>
      <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 max-w-[430px] mb-4">
        {ACCENTS.map((c) => (
          <button key={c} onClick={() => setPref("accent", c)} aria-label={`Accent ${c}`}
            className={`aspect-square rounded-[4px] flex items-center justify-center transition ${accent === c ? "ring-2 ring-offset-2 ring-offset-[#F3F3F3] dark:ring-offset-[#202020] ring-neutral-600 dark:ring-neutral-300 scale-[1.03]" : "hover:scale-[1.04]"}`}
            style={{ background: c }}>
            {accent === c && <Check size={16} className="text-white drop-shadow" />}
          </button>
        ))}
      </div>
      <Group>
        <Row title="Show accent color on Start and taskbar" sub="Applies to the running-app indicator and Settings highlights">
          <Toggle on onClick={() => {}} />
        </Row>
        <Row title="Show accent color on title bars and window borders">
          <Toggle on={showOn} onClick={() => setShowOn(!showOn)} />
        </Row>
      </Group>
      <p className="text-[12.5px] opacity-50 mt-4">Pick a swatch — the taskbar indicator, toggles, links and highlights across the desktop update immediately.</p>
    </div>
  );
}

export function TaskbarPage() {
  const align = useStore((s) => s.taskbarAlign);
  const setPref = useStore((s) => s.setPref);
  const [searchBox, setSearchBox] = useSpref("tbSearch", "Search icon");
  const [badges, setBadges] = useSpref("tbBadges", true);
  const [flashing, setFlashing] = useSpref("tbFlashing", true);
  return (
    <div>
      <SectionTitle>Taskbar items</SectionTitle>
      <Group>
        <Row title="Search" sub="Show the Search button on the taskbar">
          <Select value={searchBox} onChange={setSearchBox} options={["Search box", "Search icon", "Hide"]} />
        </Row>
        <Row title="Widgets" sub="Weather and news on the left of the taskbar">
          <Toggle on onClick={() => {}} />
        </Row>
      </Group>
      <SectionTitle>Taskbar behaviors</SectionTitle>
      <Group>
        <Row icon={AlignCenterHorizontal} iconColor="#038387" title="Taskbar alignment" sub="Move the Start button and app icons to the left or keep them centered">
          <span className="flex gap-1.5">
            {["center", "left"].map((a) => (
              <button key={a} onClick={() => setPref("taskbarAlign", a)}
                className={`px-3.5 py-1.5 rounded-[5px] text-[13.5px] capitalize border ${align === a ? "text-white border-transparent" : "bg-white dark:bg-white/[.08] border-black/[.12] dark:border-white/[.14]"}`}
                style={align === a ? { background: "var(--win-accent,#0067C0)" } : undefined}>{a}</button>
            ))}
          </span>
        </Row>
        <Row title="Show badges on taskbar apps">
          <Toggle on={badges} onClick={() => setBadges(!badges)} />
        </Row>
        <Row title="Show flashing on taskbar apps">
          <Toggle on={flashing} onClick={() => setFlashing(!flashing)} />
        </Row>
      </Group>
      <p className="text-[12.5px] opacity-50 mt-4">Try it: switch alignment to Left and watch the taskbar icons move — just like the real thing.</p>
    </div>
  );
}

export function PersonalizationGenericPage({ sub }) {
  const row = PERS_ROWS.find((r) => r.sub === sub);
  const [a, setA] = useSpref(`pers:${sub}:a`, true);
  const [b, setB] = useSpref(`pers:${sub}:b`, false);
  if (!row) return null;
  const content = {
    themes: (
      <Group>
        <Row title="Current theme" sub="Bloom · Light · Default Windows sounds"><Toggle on={a} onClick={() => setA(!a)} /></Row>
        <Row title="Browse more themes in the Microsoft Store" sub="Get more themes" chevron />
      </Group>
    ),
    lockscreen: (
      <Group>
        <Row title="Personalize your lock screen" sub="Picture — uses your desktop background"><Toggle on={a} onClick={() => setA(!a)} /></Row>
        <Row title="Get fun facts, tips and more on your lock screen"><Toggle on={b} onClick={() => setB(!b)} /></Row>
        <Row title="Show the lock screen background picture on the sign-in screen"><Toggle on={a} onClick={() => setA(!a)} /></Row>
      </Group>
    ),
    start: (
      <Group>
        <Row title="Show recently added apps"><Toggle on={a} onClick={() => setA(!a)} /></Row>
        <Row title="Show most used apps"><Toggle on={b} onClick={() => setB(!b)} /></Row>
        <Row title="Show recently opened items in Start, Jump Lists, and File Explorer"><Toggle on={a} onClick={() => setA(!a)} /></Row>
      </Group>
    ),
    fonts: (
      <Group>
        {["Segoe UI Variable", "Segoe UI", "Calibri", "Consolas", "Arial", "Times New Roman"].map((f) => (
          <Row key={f} title={f} sub="TrueType font family" chevron />
        ))}
      </Group>
    ),
    deviceusage: (
      <Group>
        {[["Gaming", "Discover games and manage subscriptions"], ["Family", "Connect with loved ones and keep them safer online"], ["Creativity", "Bring your ideas to life"], ["Business", "Tools to run your business"]].map(([t, d]) => (
          <Row key={t} title={t} sub={d}><Toggle on={b} onClick={() => setB(!b)} /></Row>
        ))}
      </Group>
    ),
  };
  return (
    <div>
      <p className="text-[13.5px] opacity-60 mb-4">{row.desc}</p>
      {content[sub] || <Group><Row title={row.title} sub={row.desc}><Toggle on={a} onClick={() => setA(!a)} /></Row></Group>}
    </div>
  );
}
