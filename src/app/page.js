"use client";
import dynamic from "next/dynamic";
const Shell = dynamic(() => import("@/components/shell/Shell"), { ssr: false });
export default function Page() { return <Shell />; }
