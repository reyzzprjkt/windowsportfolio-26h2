"use client";
import { useEffect, useRef, useState } from "react";
import { APPS, FS, PROJECTS } from "@/constants/data";
import { useStore } from "@/store/useStore";
import dayjs from "dayjs";

const HELP = [
  "Windows PowerShell — Rizqi's portfolio terminal",
  "",
  "  help       Show this help",
  "  dir        List files in the current folder",
  "  cd <dir>   Change folder (cd .. to go back)",
  "  echo <txt> Print text",
  "  cls        Clear the screen",
  "  about      About Rizqi",
  "  projects   List Rizqi's projects",
  "  open <app> Open an app (explorer, edge, settings, store, notepad, calculator, photos)",
  "  ver        Windows version",
  "  date/time  Current date & time",
  "  whoami     Who are you?",
  "  exit       Close the terminal",
];

export default function TerminalApp() {
  const openApp = useStore((s) => s.openApp);
  const closeApp = useStore((s) => s.closeApp);
  const [lines, setLines] = useState(["Windows PowerShell", "Copyright (C) Microsoft Corporation. All rights reserved.", "", "Try the new cross-platform PowerShell — type 'help' to begin.", ""]);
  const [input, setInput] = useState("");
  const [cwd, setCwd] = useState("thispc");
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView(); }, [lines]);

  const print = (arr) => setLines((l) => [...l, ...arr]);
  const run = (raw) => {
    const cmdline = raw.trim();
    print([`PS C:\\Users\\Rizqi${cwd !== "thispc" ? "\\" + FS[cwd].name : ""}> ${cmdline}`]);
    if (!cmdline) return;
    setHistory((h) => [cmdline, ...h]); setHIdx(-1);
    const [cmd, ...args] = cmdline.split(/\s+/);
    const arg = args.join(" ");
    switch (cmd.toLowerCase()) {
      case "help": print(HELP); break;
      case "cls": setLines([]); return;
      case "dir": print(FS[cwd].items.map((i) => `  ${i.type === "folder" ? "<DIR>" : "     "}  ${i.name}`)); break;
      case "cd": {
        if (!arg || arg === "..") { setCwd("thispc"); print(["Back at C:\\Users\\Rizqi"]); break; }
        const hit = FS[cwd].items.find((i) => i.type === "folder" && i.name.toLowerCase() === arg.toLowerCase());
        if (hit) setCwd(hit.target); else print([`cd : Cannot find path '${arg}' because it does not exist.`]);
        break;
      }
      case "echo": print([arg]); break;
      case "about": print(["Rizqi — Freelance Vibe Engineer", "Tagline: Just Do It.", "Based in Ngoro, Jombang, East Java."]); break;
      case "projects": print(PROJECTS.flatMap((p) => [`  ${p.name} — ${p.tag} (${p.year})`, `    ${p.live}`])); break;
      case "open": {
        const app = APPS.find((a) => a.id === arg.toLowerCase() || a.name.toLowerCase().includes(arg.toLowerCase()));
        if (app) { openApp(app.id); print([`Opening ${app.name}…`]); } else print([`open : '${arg}' is not a known app. Try 'help'.`]);
        break;
      }
      case "ver": print(["", "Microsoft Windows 11 Pro [Version 10.0.26100.1]", ""]); break;
      case "date": print([dayjs().format("dddd, MMMM D, YYYY")]); break;
      case "time": print([dayjs().format("HH:mm:ss")]); break;
      case "whoami": print(["desktop-rizqi\\rizqi"]); break;
      case "exit": closeApp("terminal"); return;
      default: print([`${cmd} : The term '${cmd}' is not recognized. Type 'help'.`]);
    }
    print([""]);
  };

  return (
    <div className="h-full bg-[#0C0C0C] text-[#E8E8E8] font-mono text-[13px] leading-[1.45] p-3 overflow-y-auto win-scroll cursor-text" onClick={() => inputRef.current?.focus()}>
      {lines.map((l, i) => <div key={i} className="whitespace-pre-wrap break-words min-h-[1.2em]">{l}</div>)}
      <div className="flex items-center">
        <span className="text-[#4CC2FF] shrink-0">PS C:\Users\Rizqi{cwd !== "thispc" ? "\\" + FS[cwd].name : ""}&gt;&nbsp;</span>
        <input ref={inputRef} autoFocus value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") { run(input); setInput(""); }
            else if (e.key === "ArrowUp") { e.preventDefault(); if (history[hIdx + 1]) { setHIdx(hIdx + 1); setInput(history[hIdx + 1]); } }
            else if (e.key === "ArrowDown") { e.preventDefault(); const n = hIdx - 1; setHIdx(n); setInput(n >= 0 ? history[n] : ""); }
          }}
          className="flex-1 bg-transparent outline-none caret-white min-w-0" />
      </div>
      <div ref={bottomRef} />
    </div>
  );
}
