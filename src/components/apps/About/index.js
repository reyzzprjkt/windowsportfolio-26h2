"use client";
import { Instagram, Facebook, Music2, MapPin, Briefcase, ExternalLink } from "lucide-react";
import { PROJECTS, SOCIALS } from "@/constants/data";
import { useStore } from "@/store/useStore";
import ProjectCover from "@/components/ProjectCover";

const ICONS = { Instagram, Facebook, TikTok: Music2 };
const SKILLS = ["Next.js", "React", "JavaScript", "Tailwind CSS", "Zustand", "Node.js", "UI Design", "Fiber Optic Networks", "PC & Laptop Repair"];

export default function AboutRizqi() {
  const openApp = useStore((s) => s.openApp);
  return (
    <div className="h-full overflow-y-auto win-scroll text-sm">
      <div className="h-28" style={{ background: "linear-gradient(115deg,#0067C0,#4CC2FF 55%,#744DA9)" }} />
      <div className="px-6 pb-6 max-w-2xl mx-auto">
        <div className="w-24 h-24 -mt-12 rounded-full border-4 border-white dark:border-[#2c2c2c] bg-gradient-to-br from-[#0067C0] to-[#4CC2FF] text-white flex items-center justify-center text-4xl font-bold shadow-lg">R</div>
        <h1 className="text-3xl font-bold mt-3">Rizqi</h1>
        <p className="text-lg text-[#0067C0] dark:text-[#4CC2FF] font-medium">Freelance Vibe Engineer</p>
        <p className="flex items-center gap-1.5 text-sm opacity-60 mt-1"><MapPin size={14} /> Ngoro, Jombang, East Java · <Briefcase size={14} /> Available for freelance work</p>
        <p className="mt-4 text-[15px] leading-relaxed">"Just Do It." — I build web experiences that feel like real products: operating-system portfolios, dashboards and tools for local businesses. By day I also work in the field as an ISP/fiber technician around Jombang.</p>
        <h2 className="font-semibold text-base mt-6 mb-2">Skills</h2>
        <div className="flex flex-wrap gap-1.5">{SKILLS.map((s) => <span key={s} className="px-3 py-1 rounded-full bg-black/[.05] dark:bg-white/[.08] text-[13px]">{s}</span>)}</div>
        <h2 className="font-semibold text-base mt-6 mb-2">Projects</h2>
        <div className="space-y-2">
          {PROJECTS.map((p) => (
            <button key={p.id} onClick={() => openApp("edge", { project: p.id })} className="w-full flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-white/[.05] border border-black/[.05] dark:border-white/[.06] text-left hover:shadow">
              <ProjectCover project={p} size={36} className="rounded-md border border-black/[.06] dark:border-white/[.08]" />
              <div className="flex-1 min-w-0"><p className="font-medium">{p.name}</p><p className="text-xs opacity-60 truncate">{p.desc}</p></div>
              <ExternalLink size={15} className="opacity-40 shrink-0" />
            </button>
          ))}
        </div>
        <h2 className="font-semibold text-base mt-6 mb-2">Connect</h2>
        <div className="flex flex-wrap gap-2">
          {SOCIALS.map((s) => { const Icon = ICONS[s.name]; return (
            <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/[.05] dark:bg-white/[.08] text-[13px] hover:bg-black/[.09] dark:hover:bg-white/[.14]">
              {s.name === "GitHub"
                ? <img src="/icons/github.svg" alt="" className="w-[16px] h-[16px] dark:invert" />
                : <Icon size={15} className="text-[#0067C0] dark:text-[#4CC2FF]" />}{s.name}</a>
          ); })}
        </div>
      </div>
    </div>
  );
}
