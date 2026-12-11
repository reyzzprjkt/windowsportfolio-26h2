"use client";
import { useMemo, useRef, useState } from "react";
import { Search, ArrowLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { NAV, SEARCH_INDEX } from "./nav";
import { Group, Row } from "./ui";
import { SystemPage, DisplayPage, SoundPage, PowerPage, StoragePage, AboutPage, SystemGenericPage, SYSTEM_ROWS } from "./system";
import { PersonalizationPage, BackgroundPage, ColorsPage, TaskbarPage, PersonalizationGenericPage, PERS_ROWS } from "./personalization";
import { HomePage, BluetoothPage, NetworkPage, WifiPage, AppsPage, AccountsPage, TimeLanguagePage, GamingPage, AccessibilityPage, PrivacyPage, WindowsUpdatePage } from "./pages";

export { Toggle } from "./ui";

function initialRoute(section) {
  if (section === "about") return { page: "system", sub: "about" };
  if (NAV.some((n) => n.id === section)) return { page: section, sub: null };
  return { page: "home", sub: null };
}

function subTitle(route) {
  if (!route.sub) return null;
  if (route.sub === "wifi") return "Wi-Fi";
  const row = [...SYSTEM_ROWS, ...PERS_ROWS].find((r) => r.sub === route.sub);
  return row ? row.title : route.sub;
}

export default function SettingsApp() {
  const accent = useStore((s) => s.accent);
  const section0 = useStore((s) => s.settingsSection);
  const [route, setRoute] = useState(() => initialRoute(section0));
  const [query, setQuery] = useState("");
  const scrollRef = useRef(null);

  const go = (page, sub = null) => {
    setRoute({ page, sub });
    setQuery("");
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  };
  const pageName = NAV.find((n) => n.id === route.page)?.name || "Settings";
  const st = subTitle(route);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return SEARCH_INDEX.filter((r) => r.label.toLowerCase().includes(q));
  }, [query]);

  const content = (() => {
    if (results) {
      return (
        <div>
          <p className="text-[13px] opacity-60 mb-3">{results.length} result{results.length === 1 ? "" : "s"} for “{query}”</p>
          {results.length > 0 ? (
            <Group>
              {results.map((r, i) => (
                <Row key={i} title={r.label} sub={NAV.find((n) => n.id === r.page)?.name} onClick={() => go(r.page, r.sub)} />
              ))}
            </Group>
          ) : <p className="text-sm opacity-55">No settings found. Try “display”, “wi-fi”, or “update”.</p>}
        </div>
      );
    }
    if (route.sub) {
      if (route.page === "system") {
        if (route.sub === "display") return <DisplayPage />;
        if (route.sub === "sound") return <SoundPage />;
        if (route.sub === "power") return <PowerPage />;
        if (route.sub === "storage") return <StoragePage />;
        if (route.sub === "about") return <AboutPage />;
        return <SystemGenericPage sub={route.sub} />;
      }
      if (route.page === "personalization") {
        if (route.sub === "background") return <BackgroundPage />;
        if (route.sub === "colors") return <ColorsPage />;
        if (route.sub === "taskbar") return <TaskbarPage />;
        return <PersonalizationGenericPage sub={route.sub} />;
      }
      if (route.page === "network" && route.sub === "wifi") return <WifiPage />;
    }
    switch (route.page) {
      case "home": return <HomePage go={go} />;
      case "system": return <SystemPage go={(sub) => go("system", sub)} />;
      case "bluetooth": return <BluetoothPage />;
      case "network": return <NetworkPage go={(sub) => go("network", sub)} />;
      case "personalization": return <PersonalizationPage go={(sub) => go("personalization", sub)} />;
      case "apps": return <AppsPage />;
      case "accounts": return <AccountsPage />;
      case "timelanguage": return <TimeLanguagePage />;
      case "gaming": return <GamingPage />;
      case "accessibility": return <AccessibilityPage />;
      case "privacy": return <PrivacyPage />;
      case "windowsupdate": return <WindowsUpdatePage />;
      default: return <HomePage go={go} />;
    }
  })();

  return (
    <div className="flex h-full text-sm">
      {/* ---------- sidebar ---------- */}
      <aside className="w-[248px] shrink-0 hidden sm:flex flex-col min-h-0">
        <div className="flex items-center gap-3 px-4 pt-4 pb-1">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0067C0] to-[#4CC2FF] text-white flex items-center justify-center font-semibold text-lg shrink-0">R</div>
          <div className="min-w-0">
            <p className="font-semibold text-[14.5px] truncate">Rizqi</p>
            <p className="text-[12px] opacity-60 truncate">rizqi@example.com</p>
          </div>
        </div>
        <div className="px-4 py-2.5">
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 opacity-50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a setting"
              className="w-full pl-8 pr-2 py-[7px] rounded-[5px] bg-white/80 dark:bg-white/[.07] border border-black/[.08] dark:border-white/[.1] border-b-2 outline-none text-[13px] shadow-sm"
              style={{ borderBottomColor: accent }} />
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto win-scroll px-2 pb-3">
          {NAV.map((n) => {
            const active = route.page === n.id && !results;
            return (
              <button key={n.id} onClick={() => go(n.id)}
                className={`relative w-full flex items-center gap-3 px-3 py-[9px] rounded-[5px] text-left text-[14px] transition-colors ${active ? "bg-black/[.055] dark:bg-white/[.09] font-medium" : "hover:bg-black/[.04] dark:hover:bg-white/[.06]"}`}>
                {active && <span className="absolute left-0 top-[9px] bottom-[9px] w-[3px] rounded-full" style={{ background: accent }} />}
                <n.icon size={18} strokeWidth={1.8} style={{ color: n.color }} className="shrink-0" />
                <span className="truncate">{n.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ---------- main ---------- */}
      <main ref={scrollRef} className="flex-1 overflow-y-auto win-scroll min-w-0">
        <div className="px-5 sm:px-8 py-5 max-w-[880px]">
          {/* phone category picker */}
          <div className="sm:hidden mb-4">
            <select value={route.page} onChange={(e) => go(e.target.value)}
              className="w-full px-3 py-2.5 rounded-[5px] bg-white dark:bg-white/[.08] border border-black/[.1] dark:border-white/[.12] text-[14px] outline-none">
              {NAV.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}
            </select>
            <div className="relative mt-2">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 opacity-50" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a setting"
                className="w-full pl-8 pr-2 py-[8px] rounded-[5px] bg-white/80 dark:bg-white/[.07] border border-black/[.08] dark:border-white/[.1] outline-none text-[13px]" />
            </div>
          </div>

          {route.sub && !results ? (
            <div className="mb-5">
              <div className="flex items-center gap-1.5 text-[13px] opacity-60 mb-1.5">
                <button onClick={() => go(route.page)} className="hover:underline hover:opacity-100">{pageName}</button>
                <ChevronRight size={12} />
                <span className="opacity-80">{st}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button onClick={() => go(route.page)} aria-label="Back" className="w-8 h-8 -ml-1.5 rounded-full flex items-center justify-center hover:bg-black/[.05] dark:hover:bg-white/[.08]"><ArrowLeft size={17} /></button>
                <h1 className="text-[24px] font-semibold leading-none">{st}</h1>
              </div>
            </div>
          ) : (
            <h1 className="text-[24px] font-semibold mb-5">{results ? "Search results" : pageName}</h1>
          )}

          {content}
          <div className="h-6" />
        </div>
      </main>
    </div>
  );
}
