"use client";
import { useState } from "react";
import { Plus, X, FileText } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function Notepad() {
  const text = useStore((s) => s.notepadText);
  const setPref = useStore((s) => s.setPref);
  const [tabs, setTabs] = useState(["Untitled.txt"]);
  const [active, setActive] = useState(0);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div className="h-full flex flex-col text-sm">
      <div className="flex items-end gap-1 px-2 pt-2 bg-black/[.03] dark:bg-white/[.04]">
        {tabs.map((t, i) => (
          <div key={i} onClick={() => setActive(i)} className={`flex items-center gap-2 px-3 py-1.5 rounded-t-lg cursor-pointer text-[13px] ${i === active ? "bg-white dark:bg-[#2c2c2c] shadow-sm" : "hover:bg-black/[.04]"}`}>
            <FileText size={13} className="text-[#0067C0]" />{t}
            {tabs.length > 1 && <X size={12} className="opacity-60 hover:opacity-100" onClick={(e) => { e.stopPropagation(); setTabs(tabs.filter((_, j) => j !== i)); setActive(0); }} />}
          </div>
        ))}
        <button onClick={() => { setTabs([...tabs, `Untitled ${tabs.length + 1}.txt`]); setActive(tabs.length); }} className="p-1.5 mb-0.5 rounded hover:bg-black/[.05]"><Plus size={15} /></button>
      </div>
      <textarea value={text} onChange={(e) => setPref("notepadText", e.target.value)} spellCheck={false}
        className="flex-1 resize-none outline-none p-4 bg-white dark:bg-[#1f1f1f] text-[15px] leading-relaxed win-scroll" placeholder="Type here…" />
      <div className="flex justify-end gap-4 px-3 py-1 text-xs opacity-60 border-t border-black/[.06] dark:border-white/[.08]">
        <span>Saved automatically</span><span>{words} words</span><span>{text.length} characters</span>
      </div>
    </div>
  );
}
