import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "motion/react";
import { motion, useMotionValue } from "motion/react";
import { Bubbles } from "../components/Bubbles";

type WinId = "notepad" | "media" | "winamp" | "ie" | "paint";
type Win = { id: WinId; title: string; x: number; y: number; w: number; z: number };

const ICONS: { id: WinId; label: string; icon: string }[] = [
  { id: "notepad", label: "Bloco de notas", icon: "📝" },
  { id: "media", label: "Windows Media", icon: "🎵" },
  { id: "winamp", label: "Winamp", icon: "🎧" },
  { id: "ie", label: "Internet Explorer", icon: "🌐" },
  { id: "paint", label: "MS Paint", icon: "🎨" },
];

export function Desktop() {
  const [windows, setWindows] = useState<Win[]>([]);
  const [zCounter, setZCounter] = useState(10);
  const [startOpen, setStartOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const open = (id: WinId) => {
    if (windows.find((w) => w.id === id)) {
      bringFront(id);
      return;
    }
    const cfg = ICONS.find((i) => i.id === id)!;
    const newZ = zCounter + 1;
    setZCounter(newZ);
    setWindows((ws) => [...ws, { id, title: cfg.label, x: 140 + ws.length * 30, y: 80 + ws.length * 30, w: 480, z: newZ }]);
  };
  const close = (id: WinId) => setWindows((ws) => ws.filter((w) => w.id !== id));
  const bringFront = (id: WinId) => {
    const newZ = zCounter + 1;
    setZCounter(newZ);
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, z: newZ } : w)));
  };
  const updatePos = (id: WinId, x: number, y: number) =>
    setWindows((ws) => ws.map((w) => (w.id === id ? { ...w, x, y } : w)));

  return (
    <div className="relative min-h-screen aero-sky-deep overflow-hidden pt-24">
      <Bubbles count={16} />

      <div className="relative z-10 grid grid-cols-1 gap-6 p-6 pt-4 w-28">
        {ICONS.map((i) => (
          <button
            key={i.id}
            onDoubleClick={() => open(i.id)}
            className="flex flex-col items-center gap-1 text-white text-[12px] hover:bg-white/15 rounded p-1"
            style={{ textShadow: "0 1px 2px rgba(0,0,0,0.7)" }}
            title="Clique duas vezes para abrir"
          >
            <span className="text-3xl drop-shadow-lg">{i.icon}</span>
            <span>{i.label}</span>
          </button>
        ))}
      </div>

      {windows.map((w) => (
        <DesktopWindow
          key={w.id}
          win={w}
          onClose={() => close(w.id)}
          onFocus={() => bringFront(w.id)}
          onMove={(x, y) => updatePos(w.id, x, y)}
        />
      ))}

      <div className="fixed bottom-0 left-0 right-0 taskbar h-12 flex items-center px-2 gap-2 z-[100]">
        <button onClick={() => setStartOpen(!startOpen)} className="aero-btn aero-btn-green !rounded-full !px-4 !py-1.5 text-[13px] flex items-center gap-2">
          <span className="text-base">⊞</span> Iniciar
        </button>
        <div className="flex gap-1 flex-1 ml-2">
          {windows.map((w) => (
            <button key={w.id} onClick={() => bringFront(w.id)} className="glass !rounded-md text-white text-[12px] px-3 py-1">
              {w.title}
            </button>
          ))}
        </div>
        <div className="glass !rounded-md text-white text-[12px] px-3 py-1">{time}</div>
      </div>

      {startOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-12 left-2 z-[100] w-72 glass rounded-tr-xl rounded-tl-xl overflow-hidden"
        >
          <div className="p-3 flex items-center gap-3 border-b border-white/40 bg-gradient-to-r from-[#4fa9e8]/40 to-transparent">
            <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#a8e063] to-[#56ab2f] flex items-center justify-center">😎</div>
            <p className="text-[13px] font-semibold text-[#0a3a6b]">Lucas</p>
          </div>
          <ul className="py-2 text-[13px] text-[#0a3a6b]">
            {ICONS.map((i) => (
              <li key={i.id}>
                <button onClick={() => { open(i.id); setStartOpen(false); }} className="w-full text-left px-4 py-2 hover:bg-white/40 flex items-center gap-2">
                  <span>{i.icon}</span> {i.label}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}

function DesktopWindow({
  win, onClose, onFocus, onMove,
}: {
  win: Win;
  onClose: () => void;
  onFocus: () => void;
  onMove: (x: number, y: number) => void;
}) {
  const x = useMotionValue(win.x);
  const y = useMotionValue(win.y);

  return (
    <motion.div
      onMouseDown={onFocus}
      style={{ x, y, width: win.w, zIndex: win.z, position: "absolute", left: 0, top: 0 }}
      className="glass rounded-xl overflow-hidden shadow-2xl"
    >
      <DragHandle x={x} y={y} onMove={onMove} />
      <div className="p-4 bg-white/80 text-[#0a3a6b] text-[13px]" style={{ minHeight: 220 }}>
        <WindowContent id={win.id} />
      </div>
      <button onClick={onClose} className="absolute top-2 right-2 w-5 h-5 rounded-sm bg-[#c0392b] hover:bg-[#a52a1f] text-white text-[12px] z-10">×</button>
    </motion.div>
  );
}

function DragHandle({ x, y, onMove }: { x: MotionValue<number>; y: MotionValue<number>; onMove: (x: number, y: number) => void }) {
  const startRef = useRef<{ mx: number; my: number; ox: number; oy: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    startRef.current = { mx: e.clientX, my: e.clientY, ox: x.get(), oy: y.get() };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!startRef.current) return;
    x.set(startRef.current.ox + (e.clientX - startRef.current.mx));
    y.set(startRef.current.oy + (e.clientY - startRef.current.my));
  };
  const onPointerUp = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    if (startRef.current) onMove(x.get(), y.get());
    startRef.current = null;
  };
  return (
    <div
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      className="msn-header px-3 py-2 flex items-center justify-between cursor-move select-none"
    >
      <span className="text-[13px] font-semibold">Arraste aqui</span>
    </div>
  );
}

function Notepad() {
  const [text, setText] = useState(() => localStorage.getItem("nostalgic.notepad") ?? "trabalho.txt\n\nrios brasileiros:\n - amazonas\n - são francisco\n - tietê\n");
  useEffect(() => { localStorage.setItem("nostalgic.notepad", text); }, [text]);
  return (
    <div>
      <div className="flex gap-2 text-[11px] text-gray-600 border-b pb-1 mb-2">
        <span>Arquivo</span><span>Editar</span><span>Formatar</span><span>Ajuda</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-48 bg-white/0 outline-none font-mono text-[12px] resize-none"
      />
      <p className="text-[10px] text-gray-500">salvo automaticamente — {text.length} caracteres</p>
    </div>
  );
}

function MediaPlayer() {
  const [playing, setPlaying] = useState(false);
  const [bars, setBars] = useState<number[]>(Array(16).fill(20));
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setBars(Array.from({ length: 16 }, () => 8 + Math.random() * 50)), 120);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <div className="text-center">
      <p className="font-semibold mb-2">Windows Media Player</p>
      <div className="h-32 bg-gradient-to-br from-[#4fa9e8] to-[#0a3a6b] rounded flex items-end justify-center gap-1 p-3">
        {bars.map((h, i) => (
          <div key={i} className="w-2 rounded-sm transition-all duration-150" style={{ height: h, background: `hsl(${180 + i * 8} 90% 65%)` }} />
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        <button onClick={() => setPlaying(!playing)} className="aero-btn !px-4 !py-1 text-[12px]">{playing ? "❚❚ Pausar" : "▶ Tocar"}</button>
        <span className="text-[12px]">All Star — Smash Mouth</span>
      </div>
    </div>
  );
}

function Winamp() {
  const tracks = ["Crazy Frog — Axel F", "Eiffel 65 — Blue", "Aqua — Barbie Girl", "Gigi D'Agostino — L'Amour Toujours"];
  const [idx, setIdx] = useState(0);
  return (
    <div className="bg-black text-green-300 p-3 rounded font-mono text-[11px]">
      <p className="text-amber-300">WINAMP v2.95</p>
      <ul className="mt-2 space-y-0.5">
        {tracks.map((t, i) => (
          <li key={i}>
            <button onClick={() => setIdx(i)} className={`text-left w-full hover:text-white ${i === idx ? "text-yellow-300" : ""}`}>
              {i === idx ? "▶ " : "  "}{String(i+1).padStart(2,"0")}. {t}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-yellow-300 text-[10px] animate-pulse">it really whips the llama's ass!</p>
    </div>
  );
}

function IE() {
  const [url, setUrl] = useState("http://www.terra.com.br");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const go = () => {
    setLoading(true);
    setHistory((h) => [url, ...h].slice(0, 5));
    setTimeout(() => setLoading(false), 1400);
  };
  return (
    <div>
      <div className="flex gap-2 items-center border-b pb-2 mb-2">
        <span className="text-[11px] text-gray-500">Endereço:</span>
        <input className="flex-1 border px-2 py-0.5 text-[11px]" value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === "Enter" && go()} />
        <button onClick={go} className="text-[11px] border px-2 bg-gray-100">Ir</button>
      </div>
      {loading ? (
        <div>
          <p className="text-[12px] text-gray-700">Carregando {url}…</p>
          <div className="mt-2 h-2 bg-gray-200 rounded overflow-hidden">
            <motion.div className="h-full bg-blue-500" animate={{ width: ["0%","100%"] }} transition={{ duration: 1.4 }} />
          </div>
        </div>
      ) : (
        <div className="text-[12px]">
          <p className="font-bold text-blue-700 underline">{url}</p>
          <p className="text-gray-700 mt-2">Bem-vindo ao portal! Hoje: 32 e-mails novos no Yahoo Mail.</p>
          <p className="mt-2 text-gray-500">Histórico:</p>
          <ul className="text-blue-700 underline">
            {history.map((h, i) => <li key={i}><button onClick={() => { setUrl(h); go(); }}>{h}</button></li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

function Paint() {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [color, setColor] = useState("#c0392b");
  const [size, setSize] = useState(4);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const ctx = ref.current!.getContext("2d")!;
    const p = pos(e);
    ctx.beginPath(); ctx.moveTo(p.x, p.y);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = ref.current!.getContext("2d")!;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.strokeStyle = color; ctx.lineWidth = size; ctx.lineCap = "round";
    ctx.stroke();
  };
  const end = () => { drawing.current = false; };
  const clear = () => { const ctx = ref.current!.getContext("2d")!; ctx.fillStyle = "#fff"; ctx.fillRect(0,0,440,180); };
  useEffect(clear, []);

  return (
    <div>
      <div className="flex gap-2 items-center mb-2 text-[11px]">
        {["#c0392b","#1f72c4","#56ab2f","#000","#ff8a00","#7a3cc4","#fff"].map(c => (
          <button key={c} onClick={() => setColor(c)} className={`w-5 h-5 border ${color===c?"ring-2 ring-blue-500":""}`} style={{background:c}} />
        ))}
        <select value={size} onChange={e => setSize(Number(e.target.value))} className="border px-1">
          {[2,4,8,14].map(n => <option key={n}>{n}</option>)}
        </select>
        <button onClick={clear} className="border px-2 bg-gray-100">Limpar</button>
      </div>
      <canvas ref={ref} width={440} height={180} className="border bg-white touch-none cursor-crosshair"
        onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerLeave={end} />
    </div>
  );
}

function WindowContent({ id }: { id: WinId }) {
  if (id === "notepad") return <Notepad />;
  if (id === "media") return <MediaPlayer />;
  if (id === "winamp") return <Winamp />;
  if (id === "ie") return <IE />;
  if (id === "paint") return <Paint />;
  return null;
}
