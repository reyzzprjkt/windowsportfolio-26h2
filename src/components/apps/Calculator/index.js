"use client";
import { useState } from "react";
import { Delete } from "lucide-react";

const fmt = (n) => {
  if (n === "" || n == null) return "0";
  const num = Number(n);
  if (Number.isNaN(num)) return "Error";
  return num.toLocaleString("en-US", { maximumFractionDigits: 10 });
};

export default function CalculatorApp() {
  const [cur, setCur] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [fresh, setFresh] = useState(true);
  const [hist, setHist] = useState("");

  const calc = (a, b, o) => {
    const x = parseFloat(a), y = parseFloat(b);
    if (o === "+") return x + y; if (o === "-") return x - y;
    if (o === "×") return x * y; if (o === "÷") return y === 0 ? NaN : x / y;
    if (o === "%") return x % y; return y;
  };
  const digit = (d) => { setCur(fresh || cur === "0" ? d : cur + d); setFresh(false); };
  const dot = () => { if (fresh) { setCur("0."); setFresh(false); } else if (!cur.includes(".")) setCur(cur + "."); };
  const setOperator = (o) => {
    if (prev != null && op && !fresh) { const r = calc(prev, cur, op); setPrev(String(r)); setCur(String(r)); setHist(`${fmt(r)} ${o}`); }
    else { setPrev(cur); setHist(`${fmt(cur)} ${o}`); }
    setOp(o); setFresh(true);
  };
  const equals = () => {
    if (prev == null || !op) return;
    const r = calc(prev, cur, op);
    setHist(`${fmt(prev)} ${op} ${fmt(cur)} =`); setCur(String(r)); setPrev(null); setOp(null); setFresh(true);
  };
  const clear = () => { setCur("0"); setPrev(null); setOp(null); setHist(""); setFresh(true); };
  const back = () => { if (!fresh) setCur(cur.length > 1 ? cur.slice(0, -1) : "0"); };
  const unary = (f) => { setCur(String(f(parseFloat(cur)))); setFresh(true); };

  const Btn = ({ children, onClick, className = "", accent }) => (
    <button onClick={onClick} className={`h-12 rounded flex items-center justify-center text-[15px] transition active:scale-95 ${accent ? "bg-[#0067C0] hover:bg-[#005A9E] text-white text-lg" : "bg-white/70 dark:bg-white/[.07] hover:bg-black/[.05] dark:hover:bg-white/[.12]"} ${className}`}>{children}</button>
  );
  return (
    <div className="h-full flex flex-col p-3 select-none">
      <div className="text-right px-1 pt-2 pb-3">
        <div className="h-5 text-sm opacity-50 truncate">{hist}</div>
        <div className="text-[42px] leading-tight font-semibold truncate">{fmt(cur)}</div>
      </div>
      <div className="grid grid-cols-4 gap-1 flex-1">
        <Btn onClick={() => unary((x) => x / 100)}>%</Btn><Btn onClick={clear}>CE</Btn><Btn onClick={clear}>C</Btn>
        <Btn onClick={back}><Delete size={18} /></Btn>
        <Btn onClick={() => unary((x) => 1 / x)}>1/x</Btn><Btn onClick={() => unary((x) => x * x)}>x²</Btn>
        <Btn onClick={() => unary((x) => Math.sqrt(x))}>√x</Btn><Btn onClick={() => setOperator("÷")}>÷</Btn>
        {["7","8","9"].map((d) => <Btn key={d} onClick={() => digit(d)} className="font-semibold bg-white dark:bg-white/[.1]">{d}</Btn>)}
        <Btn onClick={() => setOperator("×")}>×</Btn>
        {["4","5","6"].map((d) => <Btn key={d} onClick={() => digit(d)} className="font-semibold bg-white dark:bg-white/[.1]">{d}</Btn>)}
        <Btn onClick={() => setOperator("-")}>−</Btn>
        {["1","2","3"].map((d) => <Btn key={d} onClick={() => digit(d)} className="font-semibold bg-white dark:bg-white/[.1]">{d}</Btn>)}
        <Btn onClick={() => setOperator("+")}>+</Btn>
        <Btn onClick={() => unary((x) => -x)}>+/−</Btn>
        <Btn onClick={() => digit("0")} className="font-semibold bg-white dark:bg-white/[.1]">0</Btn>
        <Btn onClick={dot}>.</Btn>
        <Btn accent onClick={equals}>=</Btn>
      </div>
    </div>
  );
}
