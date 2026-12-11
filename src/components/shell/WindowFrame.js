"use client";
import { useRef } from "react";
import { Minus, Square, X, Copy } from "lucide-react";
import { useStore } from "@/store/useStore";
import AppIcon from "../AppIcon";

export default function WindowFrame({ app, win, phone, children }) {
  const focusApp = useStore((s) => s.focusApp);
  const closeApp = useStore((s) => s.closeApp);
  const toggleMin = useStore((s) => s.toggleMin);
  const toggleMax = useStore((s) => s.toggleMax);
  const setRect = useStore((s) => s.setRect);
  const drag = useRef(null);

  const full = phone || win.max;
  const style = full
    ? { inset: 0, width: "100%", height: "100%", zIndex: win.z, borderRadius: phone ? 0 : undefined }
    : { left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z };
  if (win.min) style.display = "none";

  const onTitleDown = (e) => {
    if (full || e.target.closest("button")) return;
    focusApp(app.id);
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    const move = (ev) => {
      if (ev.clientY <= 2) { toggleMax(app.id); up(); return; }
      setRect(app.id, { x: Math.max(-win.w + 160, Math.min(ev.clientX - drag.current.dx, window.innerWidth - 120)), y: Math.max(0, ev.clientY - drag.current.dy) });
    };
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };
  const onResizeDown = (e) => {
    e.preventDefault(); e.stopPropagation();
    const sx = e.clientX, sy = e.clientY, sw = win.w, sh = win.h;
    const move = (ev) => setRect(app.id, { w: Math.max(340, sw + ev.clientX - sx), h: Math.max(260, sh + ev.clientY - sy) });
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
    window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
  };

  return (
    <section onPointerDown={() => focusApp(app.id)} className={`anim-win absolute flex flex-col overflow-hidden rounded-lg shadow-[0_16px_50px_rgba(0,0,0,.45)] border border-black/20 dark:border-white/15 text-neutral-900 dark:text-neutral-100 ${app.id === "settings" ? "bg-[#F3F3F3]/80 dark:bg-[#202020]/80 backdrop-blur-2xl" : "bg-[#F3F3F3] dark:bg-[#202020]"}`}
      style={style} aria-label={app.name}>
      <header onPointerDown={onTitleDown} onDoubleClick={() => !phone && toggleMax(app.id)} className={`h-10 shrink-0 flex items-stretch justify-between pl-3 select-none cursor-default ${app.id === "settings" ? "bg-transparent" : "bg-[#F9F9F9] dark:bg-[#2B2B2B]"}`}>
        <div className="flex items-center gap-2 text-[13px] min-w-0">
          {app.icon
            ? <AppIcon id={app.icon} size={18} className="shrink-0" />
            : <span className="w-[18px] h-[18px] rounded flex items-center justify-center shrink-0 text-white text-[10px] font-bold" style={{ background: app.color || "#0067C0" }}>{(app.name || "A")[0]}</span>}
          <span className="truncate">{app.name}</span>
        </div>
        <div className="flex shrink-0">
          <button onClick={() => toggleMin(app.id)} className="w-11 flex items-center justify-center hover:bg-black/[.06] dark:hover:bg-white/[.08]" aria-label="Minimize"><Minus size={15} /></button>
          <button onClick={() => !phone && toggleMax(app.id)} className="w-11 flex items-center justify-center hover:bg-black/[.06] dark:hover:bg-white/[.08]" aria-label="Maximize">{win.max ? <Copy size={12} /> : <Square size={12} />}</button>
          <button onClick={() => closeApp(app.id)} className="w-11 flex items-center justify-center hover:bg-[#E81123] hover:text-white rounded-tr-lg" aria-label="Close"><X size={16} /></button>
        </div>
      </header>
      <div className={`flex-1 min-h-0 ${app.id === "settings" ? "bg-transparent" : "bg-[#F9F9F9] dark:bg-[#202020]"}`}>{children}</div>
      {!full && <div onPointerDown={onResizeDown} className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-20" />}
    </section>
  );
}
