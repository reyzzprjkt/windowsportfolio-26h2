"use client";
import { useState } from "react";
import { Plus, X, ChevronLeft, ChevronRight, RotateCw, Star, Search, Lock, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/constants/data";
import ProjectCover from "@/components/ProjectCover";

function ProjectPage({ p }) {
  if (!p) return null;
  return (
    <div className="max-w-2xl mx-auto py-10 px-6">
      <ProjectCover project={p} className="w-full h-44 rounded-2xl shadow-lg border border-black/[.06] dark:border-white/[.08]" />
      <h1 className="text-4xl font-bold mt-6">{p.name}</h1>
      <p className="text-lg opacity-60 mt-1">{p.tag} · {p.year}</p>
      <p className="mt-5 text-[17px] leading-relaxed">{p.desc}</p>
      <div className="flex flex-wrap gap-2 mt-6">{p.stack.map((s) => <span key={s} className="px-3 py-1 rounded-full bg-black/[.05] dark:bg-white/[.08] text-sm">{s}</span>)}</div>
      <div className="mt-8 p-5 rounded-xl text-white" style={{ background: `linear-gradient(120deg, ${p.color}, #111)` }}>
        <p className="font-semibold">Built by Rizqi — Freelance Vibe Engineer</p>
        <p className="text-sm opacity-80 mt-1">"Just Do It." Project beneran, live dan open source — cobain langsung di bawah.</p>
      </div>
      <div className="flex flex-wrap gap-3 mt-6">
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full text-white font-medium flex items-center gap-2 hover:opacity-90" style={{ background: p.color }}>Visit live site <ExternalLink size={15} /></a>
        <a href={p.github} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full font-medium flex items-center gap-2 border border-black/15 dark:border-white/20 hover:bg-black/[.04] dark:hover:bg-white/[.07]">View on GitHub <Github size={15} /></a>
      </div>
      <p className="text-xs opacity-50 mt-4">{p.live.replace("https://", "")} · {p.github.replace("https://", "")}</p>
    </div>
  );
}

function StartPage({ go }) {
  const [q, setQ] = useState("");
  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-semibold text-center">Good day, Rizqi</h1>
      <div className="relative max-w-xl mx-auto mt-6">
        <Search size={17} className="absolute left-4 top-3.5 opacity-50" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go("search", q)} placeholder="Search the web" className="w-full pl-11 pr-4 py-3 rounded-full shadow-md border border-black/[.06] dark:border-white/10 bg-white dark:bg-[#2b2b2b] outline-none" />
      </div>
      <p className="text-sm font-medium mt-10 mb-3 opacity-70">Projects by Rizqi</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {PROJECTS.map((p) => (
          <button key={p.id} onClick={() => go("project", p.id)} className="text-left p-4 rounded-xl bg-white dark:bg-white/[.05] shadow-sm hover:shadow-md border border-black/[.04] dark:border-white/[.06] transition">
            <div className="flex items-center gap-3">
              <ProjectCover project={p} size={40} className="rounded-lg border border-black/[.06] dark:border-white/[.08]" />
              <div><p className="font-semibold">{p.name}</p><p className="text-xs opacity-55">{p.tag} · {p.year}</p></div>
            </div>
            <p className="text-sm opacity-70 mt-2.5 line-clamp-2">{p.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Edge({ extra }) {
  const initial = extra?.project ? [{ kind: "project", id: extra.project }] : [{ kind: "start" }];
  const [tabs, setTabs] = useState(initial);
  const [active, setActive] = useState(0);
  const tab = tabs[active] || { kind: "start" };
  const go = (kind, id) => { const nt = [...tabs]; nt[active] = { kind, id }; setTabs(nt); };
  const urlFor = (t) => t.kind === "project" ? (PROJECTS.find((p) => p.id === t.id)?.live || "https://reyzzprjkt.vercel.app") : t.kind === "search" ? `https://www.bing.com/search?q=${encodeURIComponent(t.id || "")}` : "https://www.bing.com — Start page";
  const titleFor = (t) => t.kind === "project" ? PROJECTS.find((p) => p.id === t.id)?.name : t.kind === "search" ? t.id : "New tab";
  const [addr, setAddr] = useState("");
  return (
    <div className="flex flex-col h-full text-sm">
      <div className="flex items-end gap-1 px-2 pt-1.5 bg-black/[.04] dark:bg-white/[.05]">
        {tabs.map((t, i) => (
          <div key={i} onClick={() => setActive(i)} className={`flex items-center gap-2 pl-3 pr-2 py-[7px] rounded-t-lg w-48 cursor-pointer text-[13px] ${i === active ? "bg-white dark:bg-[#252525]" : "hover:bg-black/[.04] dark:hover:bg-white/[.05]"}`}>
            <span className="truncate flex-1">{titleFor(t)}</span>
            <X size={12} className="opacity-60 shrink-0" onClick={(e) => { e.stopPropagation(); if (tabs.length > 1) { setTabs(tabs.filter((_, j) => j !== i)); setActive(0); } }} />
          </div>
        ))}
        <button onClick={() => { setTabs([...tabs, { kind: "start" }]); setActive(tabs.length); }} className="p-1.5 mb-1 rounded hover:bg-black/[.05]"><Plus size={15} /></button>
      </div>
      <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white dark:bg-[#252525] border-b border-black/[.05] dark:border-white/[.06]">
        <button className="p-1.5 rounded-full hover:bg-black/[.05]" onClick={() => go("start")}><ChevronLeft size={16} /></button>
        <button className="p-1.5 rounded-full opacity-40"><ChevronRight size={16} /></button>
        <button className="p-1.5 rounded-full hover:bg-black/[.05]"><RotateCw size={14} /></button>
        <div className="flex-1 flex items-center gap-2 px-3 py-[5px] rounded-full bg-black/[.04] dark:bg-white/[.07]">
          <Lock size={12} className="text-green-600 shrink-0" />
          <input value={addr} placeholder={urlFor(tab)} onChange={(e) => setAddr(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { const q = addr.toLowerCase(); const hit = PROJECTS.find((p) => q.includes(p.id) || q.includes(p.live.replace("https://", ""))) || PROJECTS.find((p) => q.includes(p.name.toLowerCase())); hit ? go("project", hit.id) : go("search", addr); setAddr(""); } }}
            className="flex-1 bg-transparent outline-none text-[13px] min-w-0" />
        </div>
        <button className="p-1.5 rounded-full hover:bg-black/[.05]"><Star size={16} /></button>
      </div>
      <div className="flex-1 overflow-y-auto win-scroll bg-[#F7F7F7] dark:bg-[#1c1c1c]">
        {tab.kind === "project" ? <ProjectPage p={PROJECTS.find((p) => p.id === tab.id)} />
        : tab.kind === "search" ? (
          <div className="max-w-2xl mx-auto py-10 px-6">
            <h2 className="text-xl font-semibold">Results for "{tab.id}"</h2>
            {PROJECTS.map((p) => <button key={p.id} onClick={() => go("project", p.id)} className="block text-left mt-5"><p className="text-[#0067C0] text-lg hover:underline">{p.name} — {p.live.replace("https://", "")}</p><p className="text-sm opacity-60">{p.desc}</p></button>)}
            <p className="text-sm opacity-50 mt-8">About {PROJECTS.length} results (demo search inside this portfolio).</p>
          </div>
        ) : <StartPage go={go} />}
      </div>
    </div>
  );
}
