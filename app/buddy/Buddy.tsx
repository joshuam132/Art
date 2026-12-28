"use client";
import { useEffect, useRef, useState } from "react";

const faces = {
  calm: "M65 62h.1M135 62h.1M80 105q20 12 40 0",
  happy: "M52 66q13-20 26 0M122 66q13-20 26 0M70 98q30 34 60 0",
  focus: "M52 62h26M122 62h26M82 108h36",
};
const words = {
  en: { hi: ["How is your day going?", "Have you had some water?", "One thing at a time."], work: "Focus time", rest: "Break time", start: "Start focus", stop: "Stop focus" },
  sw: { hi: ["Siku yako inaendaje?", "Umekunywa maji?", "Jambo moja kwa wakati."], work: "Wakati wa kazi", rest: "Pumzika", start: "Anza kazi", stop: "Acha" },
};
type Session = { mode: "work" | "rest"; end: number } | null;
const begin = (mode: "work" | "rest"): Session => ({ mode, end: Date.now() + (mode === "work" ? 25 : 5) * 60000 });

export default function Buddy() {
  const [lang, setLang] = useState<"en" | "sw">("en");
  const [session, setSession] = useState<Session>(null);
  const [now, setNow] = useState<number | null>(null);
  const [hello, setHello] = useState("");
  const hold = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const held = useRef(false);
  const t = words[lang];

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (session && now && now >= session.end) setSession(begin(session.mode === "work" ? "rest" : "work"));
  }, [now, session]);
  useEffect(() => {
    if (!hello) return;
    const id = setTimeout(() => setHello(""), 4000);
    return () => clearTimeout(id);
  }, [hello]);

  const toggle = () => { setHello(""); setSession(s => (s ? null : begin("work"))); };
  const release = () => clearTimeout(hold.current);
  const left = session ? Math.min(Math.ceil((session.end - (now ?? Date.now())) / 1000), session.mode === "work" ? 1500 : 300) : 0;
  const face = hello || session?.mode === "rest" ? faces.happy : session ? faces.focus : faces.calm;

  return (
    <main>
      <div className="time">{now ? new Date(now).toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" }) : "--:--"}</div>
      <button className="face" aria-label="Tap to chat, hold to focus"
        onPointerDown={() => { held.current = false; hold.current = setTimeout(() => { held.current = true; toggle(); }, 3000); }}
        onPointerUp={release} onPointerLeave={release} onPointerCancel={release}
        onContextMenu={e => e.preventDefault()}
        onClick={() => { if (held.current) { held.current = false; return; } if (!session) setHello(t.hi[Math.floor(Math.random() * t.hi.length)]); }}>
        <svg viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round"><path d={face} /></svg>
      </button>
      <p aria-live="polite">{session ? `${session.mode === "work" ? t.work : t.rest} ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : hello}</p>
      <div className="row">
        <button onClick={toggle}>{session ? t.stop : t.start}</button>
        <select value={lang} aria-label="Language" onChange={e => setLang(e.target.value as "en" | "sw")}>
          <option value="en">English</option><option value="sw">Kiswahili</option>
        </select>
      </div>
    </main>
  );
}
