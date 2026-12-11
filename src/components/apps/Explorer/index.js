"use client";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronUp, Search, File, Home, FolderPlus } from "lucide-react";
import { FS, PROJECTS } from "@/constants/data";
import { useStore } from "@/store/useStore";
import ProjectCover from "@/components/ProjectCover";

const SIDEBAR = [
  { id: "home", name: "Home", icon: Home },
  { id: "pictures", name: "Gallery", img: "pics" },
  { id: "onedrive", name: "OneDrive", img: "onedrive" },
  { id: "desktop", name: "Desktop", img: "thispc" },
  { id: "documents", name: "Documents", img: "docs" },
  { id: "downloads", name: "Downloads", img: "downloads" },
  { id: "pictures", name: "Pictures", img: "pics" },
  { id: "projects", name: "Projects", img: "folder" },
  { id: "thispc", name: "This PC", img: "thispc" },
];

export default function Explorer({ extra }) {
  const openApp = useStore((s) => s.openApp);
  const customFolders = useStore((s) => s.customFolders);
  const addFolder = useStore((s) => s.addFolder);
  const [path, setPath] = useState([extra?.folder || "thispc"]);
  const [sel, setSel] = useState(null);
  const [query, setQuery] = useState("");
  const cur = path[path.length - 1];
  const folder = FS[cur] || FS.thispc;

  const items = useMemo(() => {
    let list = [...folder.items];
    (customFolders[cur] || []).forEach((n) => list.push({ name: n, type: "folder", target: "thispc" }));
    if (query) list = list.filter((i) => i.name.toLowerCase().includes(query.toLowerCase()));
    return list;
  }, [folder, query, customFolders, cur]);

  const selItem = items.find((i) => i.name === sel);
  const selProject = selItem?.type === "project" ? PROJECTS.find((p) => p.id === selItem.project) : null;

  const openItem = (it) => {
    if (it.type === "folder") { setPath([...path, it.target]); setSel(null); }
    else if (it.type === "project") openApp("edge", { project: it.project });
    else if (it.type === "photo") openApp("photos", { index: it.photo });
    else if (it.app) openApp(it.app);
  };

  const iconFor = (it) =>
    it.type === "folder" ? <img src="/icons/folder.svg" alt="" className="w-10 h-10" />
    : it.type === "drive" ? <img src="/icons/thispc.svg" alt="" className="w-10 h-10" />
    : it.type === "photo" ? <img src={`/photos/${it.name}`} alt="" className="w-10 h-10 object-cover rounded" />
    : it.type === "project" ? <ProjectCover project={PROJECTS.find((p) => p.id === it.project)} size={40} className="rounded-md border border-black/[.06] dark:border-white/[.08]" />
    : it.name.endsWith(".txt") ? <img src="/icons/notepad.svg" alt="" className="w-9 h-9" />
    : <File size={32} className="text-neutral-400" />;

  return (
    <div className="flex h-full text-sm">
      <aside className="w-44 shrink-0 bg-black/[.03] dark:bg-white/[.04] py-2 overflow-y-auto win-scroll hidden sm:block">
        {SIDEBAR.map((s, i) => (
          <button key={i} onClick={() => { if (FS[s.id]) { setPath([s.id]); setSel(null); } }}
            className={`w-full flex items-center gap-2.5 px-3.5 py-[7px] text-left hover:bg-black/[.05] dark:hover:bg-white/[.07] ${cur === s.id ? "bg-black/[.06] dark:bg-white/[.09] font-medium" : ""}`}>
            {s.img
              ? <img src={`/icons/${s.img}.svg`} alt="" className="w-[18px] h-[18px] shrink-0" />
              : <s.icon size={16} className="text-[#0067C0] shrink-0" />}{s.name}
          </button>
        ))}
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-2 px-3 py-2 border-b border-black/[.06] dark:border-white/[.08]">
          <button disabled={path.length <= 1} onClick={() => setPath(path.slice(0, -1))} className="p-1 rounded hover:bg-black/[.05] disabled:opacity-30"><ChevronLeft size={16} /></button>
          <button className="p-1 rounded opacity-30"><ChevronRight size={16} /></button>
          <button disabled={path.length <= 1} onClick={() => setPath(path.slice(0, -1))} className="p-1 rounded hover:bg-black/[.05] disabled:opacity-30"><ChevronUp size={16} /></button>
          <div className="flex-1 flex items-center gap-1.5 px-2.5 py-1 rounded border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[.06] text-[13px] truncate">
            <img src="/icons/thispc.svg" alt="" className="w-4 h-4 shrink-0" />
            {path.map((p, i) => <span key={i} className="flex items-center gap-1"><span className="hover:underline cursor-pointer" onClick={() => setPath(path.slice(0, i + 1))}>{FS[p]?.name}</span>{i < path.length - 1 && <ChevronRight size={12} className="opacity-50" />}</span>)}
          </div>
          <div className="relative w-40 hidden md:block">
            <Search size={14} className="absolute left-2 top-2 opacity-50" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${folder.name}`} className="w-full pl-7 pr-2 py-1 rounded border border-black/10 dark:border-white/15 bg-white/60 dark:bg-white/[.06] outline-none text-[13px]" />
          </div>
          <button onClick={() => { const n = prompt("New folder name:", "New folder"); if (n) addFolder(cur, n); }} className="flex items-center gap-1 px-2 py-1 rounded hover:bg-black/[.05] text-[13px]"><FolderPlus size={15} /> New</button>
        </div>
        <div className="flex flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto win-scroll p-3">
            <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-1">
              {items.map((it) => (
                <button key={it.name} onClick={() => setSel(it.name)} onDoubleClick={() => openItem(it)}
                  className={`flex flex-col items-center gap-1.5 p-2.5 rounded border ${sel === it.name ? "bg-[#CCE8FF]/70 dark:bg-[#004578]/50 border-[#99D1FF]" : "border-transparent hover:bg-black/[.04] dark:hover:bg-white/[.05]"}`}>
                  {iconFor(it)}
                  <span className="text-xs text-center leading-tight break-words w-full">{it.name}</span>
                </button>
              ))}
              {items.length === 0 && <p className="col-span-full text-center opacity-50 py-10">This folder is empty.</p>}
            </div>
            <p className="text-xs opacity-50 mt-3">{items.length} item{items.length !== 1 ? "s" : ""} — double-click to open</p>
          </div>
          {selItem && (
            <aside className="w-52 shrink-0 border-l border-black/[.06] dark:border-white/[.08] p-3.5 overflow-y-auto win-scroll hidden md:block">
              <div className="flex justify-center py-2">{iconFor(selItem)}</div>
              <p className="font-semibold text-center break-words">{selItem.name}</p>
              <p className="text-xs opacity-60 text-center capitalize">{selItem.type}</p>
              {selProject && <div className="mt-3 text-[13px] space-y-2">
                <p>{selProject.desc}</p>
                <p><span className="opacity-60">Category: </span>{selProject.tag}</p>
                <p><span className="opacity-60">Stack: </span>{selProject.stack.join(", ")}</p>
                <p className="break-all"><span className="opacity-60">Live: </span>{selProject.live.replace("https://", "")}</p>
                <button onClick={() => openItem(selItem)} className="w-full mt-1 py-1.5 rounded bg-[#0067C0] text-white">Open in Edge</button>
                <a href={selProject.live} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-1.5 rounded border border-black/15 dark:border-white/20 hover:bg-black/[.04] dark:hover:bg-white/[.07]">Visit live site</a>
                <a href={selProject.github} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-1.5 rounded border border-black/15 dark:border-white/20 hover:bg-black/[.04] dark:hover:bg-white/[.07]">View on GitHub</a>
              </div>}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
