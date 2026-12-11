"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PHOTOS } from "@/constants/data";

export default function Photos({ extra }) {
  const [view, setView] = useState(extra?.index ?? null);
  return (
    <div className="h-full flex flex-col text-sm relative">
      <div className="px-4 py-3 flex items-baseline gap-3">
        <h1 className="text-xl font-semibold">Gallery</h1>
        <span className="text-xs opacity-55">{PHOTOS.length} photos · Rizqi's field work & Jombang</span>
      </div>
      <div className="flex-1 overflow-y-auto win-scroll px-4 pb-4">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-1.5">
          {PHOTOS.map((src, i) => (
            <button key={src} onClick={() => setView(i)} className="aspect-square overflow-hidden rounded-md group">
              <img src={src} alt={`Rizqi photo ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {view != null && (
        <div className="absolute inset-0 bg-black/95 flex flex-col anim-fade z-10">
          <div className="flex items-center justify-between px-4 py-2.5 text-white">
            <span className="text-sm">rizqi-{String(view + 1).padStart(2, "0")}.jpg — {view + 1} of {PHOTOS.length}</span>
            <button onClick={() => setView(null)} className="p-1.5 rounded hover:bg-white/15"><X size={18} /></button>
          </div>
          <div className="flex-1 flex items-center justify-center gap-2 px-2 min-h-0 pb-4">
            <button onClick={() => setView((view + PHOTOS.length - 1) % PHOTOS.length)} className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 shrink-0"><ChevronLeft /></button>
            <img src={PHOTOS[view]} alt="" className="max-h-full max-w-[86%] object-contain rounded shadow-2xl" />
            <button onClick={() => setView((view + 1) % PHOTOS.length)} className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 shrink-0"><ChevronRight /></button>
          </div>
        </div>
      )}
    </div>
  );
}
