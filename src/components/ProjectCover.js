"use client";

// CSS-drawn project covers (no binary images): a letter-free silhouette of
// each real project — an X/Twitter-style profile for the Portfolio hub, a
// macOS desktop (menu bar, window, Dock) for the macOS Portfolio.
// `size` renders a square tile; pass `className` for a wide hero instead.
// Inner shapes use container-query units (cqh) so circles stay circular
// and proportions hold at any aspect ratio.
export default function ProjectCover({ project, size, className = "" }) {
  const style = { ...(size ? { width: size, height: size } : {}), containerType: "size" };
  if (project.cover === "macos") {
    return (
      <div aria-hidden className={`relative overflow-hidden shrink-0 ${className}`} style={{ ...style, background: "linear-gradient(135deg,#1B4F9C,#5E5CE6 55%,#BF5AF2)" }}>
        <div className="absolute top-0 inset-x-0 h-[9%] bg-white/25 flex items-center px-[4cqh] gap-[3cqh]">
          <span className="h-[55%] aspect-square rounded-full bg-white/90" />
          <span className="h-[38%] w-[16cqh] rounded-full bg-white/70" />
          <span className="h-[38%] w-[10cqh] rounded-full bg-white/50" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 top-[22%] bottom-[26%] w-[68%] max-w-[110cqh] rounded-[2.5cqh] bg-white/95 shadow-lg overflow-hidden">
          <div className="h-[16%] bg-neutral-200/90 flex items-center px-[3cqh] gap-[2cqh]">
            <span className="h-[52%] aspect-square rounded-full bg-[#FF5F57]" />
            <span className="h-[52%] aspect-square rounded-full bg-[#FEBC2E]" />
            <span className="h-[52%] aspect-square rounded-full bg-[#28C840]" />
          </div>
          <div className="p-[5cqh] space-y-[4cqh]">
            <div className="h-[3.5cqh] min-h-[3px] w-3/5 rounded-full bg-neutral-300" />
            <div className="h-[3.5cqh] min-h-[3px] w-4/5 rounded-full bg-neutral-200" />
            <div className="h-[3.5cqh] min-h-[3px] w-2/5 rounded-full bg-neutral-200" />
          </div>
        </div>
        <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 h-[13%] px-[2.5cqh] rounded-[999px] bg-white/30 flex items-center gap-[2cqh]">
          {["#0A84FF", "#30D158", "#FF9F0A", "#FF375F", "#64D2FF"].map((c) => (
            <span key={c} className="h-[62%] aspect-square rounded-[28%]" style={{ background: c }} />
          ))}
        </div>
      </div>
    );
  }
  // xprofile — Portfolio hub
  return (
    <div aria-hidden className={`relative overflow-hidden shrink-0 bg-white ${className}`} style={style}>
      <div className="absolute top-0 inset-x-0 h-[36%]" style={{ background: "linear-gradient(115deg,#0F1419,#1D9BF0 130%)" }} />
      <div className="absolute left-[6cqh] top-[22%] h-[34cqh] aspect-square rounded-full border-[3px] border-white shadow" style={{ background: "linear-gradient(135deg,#F59E0B,#EA580C)" }} />
      <div className="absolute right-[6cqh] top-[44%] h-[11cqh] w-[24cqh] max-w-[40%] rounded-full bg-[#0F1419]" />
      <div className="absolute left-[6cqh] right-[10cqh] top-[63%] space-y-[3.5cqh]">
        <div className="h-[4cqh] min-h-[3px] w-1/2 max-w-[46cqh] rounded-full bg-neutral-800" />
        <div className="h-[4cqh] min-h-[3px] w-4/5 max-w-[70cqh] rounded-full bg-neutral-300" />
        <div className="h-[4cqh] min-h-[3px] w-3/5 max-w-[54cqh] rounded-full bg-neutral-200" />
      </div>
      <div className="absolute left-[6cqh] right-[6cqh] bottom-[7%] flex gap-[4cqh] max-w-[90cqh]">
        <span className="h-[1.8cqh] min-h-[3px] flex-1 rounded-full bg-[#1D9BF0]" />
        <span className="h-[1.8cqh] min-h-[3px] flex-1 rounded-full bg-neutral-200" />
        <span className="h-[1.8cqh] min-h-[3px] flex-1 rounded-full bg-neutral-200" />
      </div>
    </div>
  );
}
