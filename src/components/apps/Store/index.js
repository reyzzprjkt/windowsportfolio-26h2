"use client";
import { useEffect, useRef, useState } from "react";
import { Search, Star, Check, Download } from "lucide-react";
import { STORE_CATALOG } from "@/constants/data";
import { useStore } from "@/store/useStore";

export default function StoreApp() {
  const installed = useStore((s) => s.installed);
  const installApp = useStore((s) => s.installApp);
  const openApp = useStore((s) => s.openApp);
  const [progress, setProgress] = useState({});
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const timers = useRef({});
  useEffect(() => () => Object.values(timers.current).forEach(clearInterval), []);

  const startInstall = (id) => {
    setProgress((p) => ({ ...p, [id]: 0 }));
    timers.current[id] = setInterval(() => {
      setProgress((p) => {
        const next = (p[id] || 0) + Math.random() * 22 + 8;
        if (next >= 100) { clearInterval(timers.current[id]); installApp(id); const c = { ...p }; delete c[id]; return c; }
        return { ...p, [id]: next };
      });
    }, 260);
  };

  const cats = ["All", ...new Set(STORE_CATALOG.map((a) => a.cat))];
  const list = STORE_CATALOG.filter((a) => (cat === "All" || a.cat === cat) && a.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="flex h-full text-sm">
      <aside className="w-44 shrink-0 p-3 hidden sm:block">
        <div className="relative mb-3">
          <Search size={14} className="absolute left-2.5 top-2.5 opacity-50" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search apps" className="w-full pl-8 pr-2 py-[7px] rounded-full bg-white dark:bg-white/[.06] border border-black/[.07] dark:border-white/[.08] outline-none text-[13px]" />
        </div>
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`w-full text-left px-3 py-2 rounded-md text-[14px] hover:bg-black/[.04] dark:hover:bg-white/[.06] ${cat === c ? "bg-black/[.05] dark:bg-white/[.08] font-medium" : ""}`}>{c}</button>
        ))}
        <div className="mt-4 px-3 text-xs opacity-50">{installed.length} app{installed.length !== 1 ? "s" : ""} installed — they appear in Start.</div>
      </aside>
      <main className="flex-1 overflow-y-auto win-scroll p-5">
        <div className="rounded-2xl p-6 text-white mb-5" style={{ background: "linear-gradient(115deg,#0067C0,#4CC2FF 55%,#744DA9)" }}>
          <h1 className="text-2xl font-semibold">Apps Rizqi actually uses</h1>
          <p className="opacity-85 mt-1">Install one — it lands in your Start menu, ready to open.</p>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-3">
          {list.map((a) => {
            const isIn = installed.includes(a.id);
            const prog = progress[a.id];
            return (
              <div key={a.id} className="p-4 rounded-xl bg-white dark:bg-white/[.05] border border-black/[.05] dark:border-white/[.06] shadow-sm">
                <div className="flex items-start gap-3">
                  {a.icon
                    ? <img src={`/icons/${a.icon}.svg`} alt="" className="w-12 h-12 shrink-0" />
                    : <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl font-bold shrink-0" style={{ background: a.color }}>{a.name[0]}</div>}
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold truncate">{a.name}</p>
                    <p className="text-xs opacity-55 truncate">{a.dev}</p>
                    <p className="text-xs flex items-center gap-1 mt-0.5"><Star size={11} className="text-[#FF8C00]" fill="#FF8C00" />{a.rating} · {a.cat}</p>
                  </div>
                </div>
                <div className="mt-3.5">
                  {prog != null ? (
                    <div><div className="h-1.5 rounded bg-black/10 dark:bg-white/10 overflow-hidden"><div className="h-full bg-[#0067C0] transition-all" style={{ width: `${Math.min(prog, 100)}%` }} /></div><p className="text-xs opacity-60 mt-1.5 flex items-center gap-1"><Download size={11} /> Downloading… {Math.floor(Math.min(prog, 100))}%</p></div>
                  ) : isIn ? (
                    <button onClick={() => openApp(`gen:${a.id}`)} className="px-5 py-1.5 rounded-full bg-black/[.05] dark:bg-white/[.1] font-medium hover:bg-black/[.08] flex items-center gap-1.5"><Check size={14} className="text-green-600" /> Open</button>
                  ) : (
                    <button onClick={() => startInstall(a.id)} className="px-6 py-1.5 rounded-full bg-[#0067C0] hover:bg-[#005A9E] text-white font-medium">Get</button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
