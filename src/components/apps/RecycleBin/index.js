"use client";
import { Trash2, Undo2, FileQuestion } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function RecycleBin() {
  const binItems = useStore((s) => s.binItems);
  const emptyBin = useStore((s) => s.emptyBin);
  const removeBinItem = useStore((s) => s.removeBinItem);
  return (
    <div className="h-full flex flex-col text-sm">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-black/[.06] dark:border-white/[.08]">
        <button disabled={!binItems.length} onClick={emptyBin} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded hover:bg-black/[.05] disabled:opacity-40"><Trash2 size={15} /> Empty Recycle Bin</button>
        <span className="text-xs opacity-55">{binItems.length} item{binItems.length !== 1 ? "s" : ""}</span>
      </div>
      <div className="flex-1 overflow-y-auto win-scroll p-3">
        {binItems.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-45 gap-2"><FileQuestion size={44} /><p>The Recycle Bin is empty.</p></div>
        ) : binItems.map((b) => (
          <div key={b.name} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-black/[.04] dark:hover:bg-white/[.05]">
            <Trash2 size={18} className="text-neutral-400 shrink-0" />
            <div className="flex-1 min-w-0"><p className="truncate font-medium">{b.name}</p><p className="text-xs opacity-55">Deleted from {b.from} · {b.size}</p></div>
            <button onClick={() => removeBinItem(b.name)} className="flex items-center gap-1 px-2.5 py-1 rounded bg-black/[.05] dark:bg-white/[.1] text-[13px]"><Undo2 size={13} /> Restore</button>
          </div>
        ))}
      </div>
    </div>
  );
}
