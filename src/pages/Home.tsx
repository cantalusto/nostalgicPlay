import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";

const MESSAGES = ["Você lembra?", "Sim, eu lembro.", "Bons tempos."];

function TypingMessages() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "deleting">("typing");

  useEffect(() => {
    const current = MESSAGES[index];
    if (phase === "typing") {
      if (text.length < current.length) {
        const t = setTimeout(() => setText(current.slice(0, text.length + 1)), 100);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase("deleting"), 2000);
      return () => clearTimeout(t);
    }
    if (text.length > 0) {
      const t = setTimeout(() => setText(current.slice(0, text.length - 1)), 50);
      return () => clearTimeout(t);
    }
    setIndex((i) => (i + 1) % MESSAGES.length);
    setPhase("typing");
  }, [text, phase, index]);

  return (
    <div className="absolute left-[48.5%] md:left-[47.5%] lg:left-[48.5%] -translate-x-1/2 bottom-[32%] z-30 w-[110px] sm:w-[130px] flex justify-start text-left">
      <span className="font-nokia text-[#2A3616] text-[10px] sm:text-[14px] leading-tight break-words min-h-[1.5em]">
        {text}
        <motion.span
          className="inline-block w-1.5 h-3 bg-[#2A3616] ml-1 align-middle"
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen pt-24 md:pt-32 flex flex-col items-center overflow-hidden scanlines grain bg-[#1a0f08]">
      <video
        className="absolute inset-0 z-0 w-full h-full object-cover crt-flicker"
        style={{ filter: "sepia(0.55) saturate(1.05) contrast(1.05) brightness(0.95)" }}
        autoPlay loop muted playsInline
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260427_054418_a6d194f0-ac86-4df9-abe5-ded73e596d7c.mp4"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#3a200f]/30 via-transparent to-[#1a0f08]/60" />
      <div className="relative z-20 pointer-events-none text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-instrument italic text-[42px] md:text-[64px] lg:text-[84px] leading-[0.85] tracking-tight text-[#fdf6e6] mb-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
        >
          Antes da pressa, <br /> havia silêncio.
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-[16px] md:text-[18px] text-[#fdf6e6]/80 leading-relaxed font-normal max-w-xl mx-auto"
        >
          Uma carta por dia, uma fita girando, um polaroid amarelando. Reabra a gaveta da memória.
        </motion.div>
      </div>
      <TypingMessages />
    </section>
  );
}

const DECADES = {
  "70s": { bg: "#e8d5a8", accent: "#c0392b", ink: "#3b2614", note: "vinil quente, sol de domingo" },
  "80s": { bg: "#f1c0d1", accent: "#7a3cc4", ink: "#2a0f3a", note: "néon, walkman, cassete" },
  "90s": { bg: "#cfe7d8", accent: "#0a7a5a", ink: "#0d2a1f", note: "VHS, dial-up, fliperama" },
  "00s": { bg: "#cfd9f0", accent: "#1f4ec0", ink: "#0d1f3a", note: "MSN, iPod, orkut" },
} as const;
type DecadeKey = keyof typeof DECADES;

function DecadeSection({ decade, onChange }: { decade: DecadeKey; onChange: (d: DecadeKey) => void }) {
  const cfg = DECADES[decade];
  return (
    <section id="Década" className="relative py-24 px-6 transition-colors duration-700" style={{ background: cfg.bg, color: cfg.ink }}>
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-caveat text-[28px]" style={{ color: cfg.accent }}>volte no tempo</p>
        <h2 className="font-instrument italic text-[44px] md:text-[64px] leading-[0.95] tracking-tight mb-3">Escolha sua década.</h2>
        <p className="font-sans text-[15px] opacity-70 max-w-md mx-auto mb-10">Cada era tem um cheiro próprio. Toque em uma e sinta a diferença.</p>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {(Object.keys(DECADES) as DecadeKey[]).map((d) => {
            const active = d === decade;
            return (
              <button key={d} onClick={() => onChange(d)} className="font-pixel text-[12px] px-5 py-3 rounded-md border-2 transition-all"
                style={{
                  background: active ? cfg.accent : "transparent",
                  color: active ? "#fdf6e6" : cfg.ink,
                  borderColor: cfg.accent,
                  boxShadow: active ? `4px 4px 0 ${cfg.ink}` : "none",
                  transform: active ? "translate(-2px,-2px)" : "none",
                }}>{d}</button>
            );
          })}
        </div>
        <div className="inline-block font-vt text-[22px] px-6 py-3 rounded-sm border" style={{ borderColor: cfg.accent, color: cfg.accent }}>
          &gt; {cfg.note}_
        </div>
      </div>
    </section>
  );
}

type Polaroid = { id: number; caption: string; date: string; rotate: number; x: number; y: number; hue: string };
const POLAROIDS: Polaroid[] = [
  { id: 1, caption: "verão de 97", date: "JAN/97", rotate: -6, x: -260, y: 0, hue: "linear-gradient(135deg,#f6c98d,#c97a3a)" },
  { id: 2, caption: "festa do colégio", date: "JUN/99", rotate: 4, x: -80, y: 30, hue: "linear-gradient(135deg,#e7a8c6,#7a3c8e)" },
  { id: 3, caption: "primeiro show", date: "OUT/02", rotate: -3, x: 100, y: -10, hue: "linear-gradient(135deg,#a8d8e7,#1f6cc0)" },
  { id: 4, caption: "fim de tarde", date: "MAR/95", rotate: 7, x: 270, y: 40, hue: "linear-gradient(135deg,#cfe7a8,#3a8a3c)" },
  { id: 5, caption: "praia, sem celular", date: "DEZ/01", rotate: -8, x: -160, y: 200, hue: "linear-gradient(135deg,#f3d28a,#c9633a)" },
  { id: 6, caption: "casa da vó", date: "ABR/93", rotate: 5, x: 60, y: 220, hue: "linear-gradient(135deg,#e7c8a8,#8e633c)" },
  { id: 7, caption: "viagem de carro", date: "JUL/00", rotate: -2, x: 220, y: 230, hue: "linear-gradient(135deg,#d8c0e7,#5a3c8e)" },
];

function DraggablePolaroid({ p }: { p: Polaroid }) {
  const x = useMotionValue(p.x);
  const y = useMotionValue(p.y);
  return (
    <motion.div drag dragMomentum={false} whileDrag={{ scale: 1.05, rotate: 0, zIndex: 50 }} whileHover={{ scale: 1.03, rotate: 0 }}
      style={{ x, y, rotate: p.rotate }}
      className="absolute left-1/2 top-6 -translate-x-1/2 w-48 bg-[#fdf6e6] p-3 pb-12 shadow-[0_8px_24px_rgba(0,0,0,0.18)] cursor-grab active:cursor-grabbing select-none">
      <div className="w-full h-44" style={{ background: p.hue, filter: "saturate(0.85) contrast(0.95)" }} />
      <div className="absolute bottom-2 left-0 right-0 text-center">
        <p className="font-caveat text-[20px] text-[#3b2614] leading-none">{p.caption}</p>
        <p className="font-vt text-[12px] text-[#3b2614]/60">{p.date}</p>
      </div>
    </motion.div>
  );
}

function PolaroidWall() {
  return (
    <section id="Memórias" className="relative bg-[#efe5d2] py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <p className="font-caveat text-[28px] text-[#c0392b]">a gaveta de memórias</p>
        <h2 className="font-instrument italic text-[44px] md:text-[64px] leading-[0.95] tracking-tight text-[#3b2614]">Polaroids que ainda não desbotaram.</h2>
        <p className="font-sans text-[15px] text-[#3b2614]/70 max-w-md mx-auto mt-3">Arraste cada uma. Coloque na ordem que sua memória pedir.</p>
      </div>
      <div className="relative h-[520px] mx-auto max-w-3xl">
        {POLAROIDS.map((p) => <DraggablePolaroid key={p.id} p={p} />)}
      </div>
    </section>
  );
}

// notes: midi numbers
const N = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const TRACKS: { title: string; artist: string; time: string; notes: number[]; tempo: number }[] = [
  { title: "Tarde de domingo", artist: "ressaca de café", time: "3:42", tempo: 0.35,
    notes: [60,62,64,65,64,62,60, 62,64,65,67,65,64,62] },
  { title: "Saudade em fita", artist: "the analog hearts", time: "4:11", tempo: 0.45,
    notes: [69,71,72,74, 72,71,69,67, 65,67,69,71, 69] },
  { title: "Última carta", artist: "amélia & os correios", time: "2:55", tempo: 0.5,
    notes: [55,57,59,60, 59,57,55, 60,62,60,59,57] },
  { title: "Estação de trem", artist: "neblina FM", time: "5:08", tempo: 0.3,
    notes: [48,52,55,60,55,52, 48,52,55,60,55,52, 50,53,57] },
  { title: "Quintal de avó", artist: "tarde tropical", time: "3:27", tempo: 0.4,
    notes: [64,67,71,72, 71,67,64, 62,64,67,69, 67,64] },
];

function Mixtape() {
  const [playing, setPlaying] = useState<number | null>(null);
  const [side, setSide] = useState<"A" | "B">("A");
  const fillPercent = useMemo(() => (playing === null ? 30 : 30 + playing * 14), [playing]);
  const ctxRef = useRef<AudioContext | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  const play = (idx: number) => {
    stopRef.current?.();
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = ctxRef.current!;
    if (ctx.state === "suspended") ctx.resume();
    const t = TRACKS[idx];
    let cancelled = false;
    let timer: number | undefined;
    const playLoop = () => {
      if (cancelled) return;
      const start = ctx.currentTime + 0.05;
      t.notes.forEach((n, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = N(n);
        gain.gain.setValueAtTime(0, start + i * t.tempo);
        gain.gain.linearRampToValueAtTime(0.12, start + i * t.tempo + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + i * t.tempo + t.tempo * 0.95);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start + i * t.tempo);
        osc.stop(start + i * t.tempo + t.tempo);
      });
      // tape hiss
      const hissBuf = ctx.createBuffer(1, ctx.sampleRate * t.notes.length * t.tempo, ctx.sampleRate);
      const data = hissBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.04;
      const hiss = ctx.createBufferSource();
      hiss.buffer = hissBuf;
      const hissGain = ctx.createGain();
      hissGain.gain.value = 0.4;
      hiss.connect(hissGain).connect(ctx.destination);
      hiss.start(start);
      timer = window.setTimeout(playLoop, t.notes.length * t.tempo * 1000);
    };
    playLoop();
    stopRef.current = () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  };

  const togglePlay = (idx: number) => {
    if (playing === idx) {
      stopRef.current?.();
      setPlaying(null);
    } else {
      setPlaying(idx);
      play(idx);
    }
  };

  useEffect(() => () => stopRef.current?.(), []);
  return (
    <section id="Mixtape" className="relative bg-[#2b1d12] py-24 px-6 text-[#fdf6e6]">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <p className="font-caveat text-[28px] text-[#f6c98d]">a mixtape do peito</p>
        <h2 className="font-instrument italic text-[44px] md:text-[64px] leading-[0.95] tracking-tight">Lado {side}. Pressione play.</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
        <div className="relative mx-auto w-[320px] h-[200px] rounded-md bg-gradient-to-b from-[#d8b88a] to-[#a78656] border-4 border-[#3b2614] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
          <div className="absolute inset-3 bg-[#fdf6e6] rounded-sm flex flex-col items-center justify-between py-3">
            <p className="font-caveat text-[22px] text-[#3b2614]">para você ♡</p>
            <div className="flex items-center gap-12">
              <div className={`w-14 h-14 rounded-full bg-[#3b2614] flex items-center justify-center ${playing !== null ? "spin-reels" : ""}`}>
                <div className="w-3 h-3 rounded-full bg-[#fdf6e6]" />
              </div>
              <div className="relative h-2 flex-1 w-24 bg-[#3b2614]/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#3b2614] transition-all duration-500" style={{ width: `${fillPercent}%` }} />
              </div>
              <div className={`w-14 h-14 rounded-full bg-[#3b2614] flex items-center justify-center ${playing !== null ? "spin-reels" : ""}`}>
                <div className="w-3 h-3 rounded-full bg-[#fdf6e6]" />
              </div>
            </div>
            <p className="font-vt text-[14px] text-[#3b2614]/70">SIDE {side} — 60 MIN</p>
          </div>
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
            <button onClick={() => setSide(side === "A" ? "B" : "A")} className="font-pixel text-[10px] bg-[#f6c98d] text-[#3b2614] px-3 py-2 border-2 border-[#3b2614] hover:bg-[#fdf6e6]">VIRAR</button>
            <button onClick={() => togglePlay(playing ?? 0)} className="font-pixel text-[10px] bg-[#c0392b] text-[#fdf6e6] px-3 py-2 border-2 border-[#3b2614] hover:bg-[#a52a1f]">{playing === null ? "PLAY" : "STOP"}</button>
          </div>
        </div>
        <ol className="space-y-1 font-vt text-[20px]">
          {TRACKS.map((t, i) => {
            const active = i === playing;
            return (
              <li key={i}>
                <button onClick={() => togglePlay(i)} className="w-full flex items-center justify-between gap-3 py-2 px-3 border-b border-dashed border-[#fdf6e6]/30 hover:bg-[#fdf6e6]/5 transition-colors text-left">
                  <span className="text-[#f6c98d] w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className={active ? "text-[#fdf6e6]" : "text-[#fdf6e6]/85"}>{t.title}</span>
                    <span className="block text-[14px] text-[#fdf6e6]/50 leading-none">{t.artist}</span>
                  </span>
                  <span className="text-[#fdf6e6]/60">{t.time}</span>
                  {active && <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 rounded-full bg-[#c0392b]" />}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

type DiaryEntry = { id: number; text: string; date: string };
const DIARY_KEY = "nostalgic.diary";

function Diary() {
  const [entry, setEntry] = useState("");
  const [entries, setEntries] = useState<DiaryEntry[]>(() => {
    try { return JSON.parse(localStorage.getItem(DIARY_KEY) ?? "[]"); } catch { return []; }
  });

  const save = () => {
    if (!entry.trim()) return;
    const next = [
      { id: Date.now(), text: entry, date: new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" }) },
      ...entries,
    ];
    setEntries(next);
    localStorage.setItem(DIARY_KEY, JSON.stringify(next));
    setEntry("");
  };
  const remove = (id: number) => {
    const next = entries.filter((e) => e.id !== id);
    setEntries(next);
    localStorage.setItem(DIARY_KEY, JSON.stringify(next));
  };

  return (
    <section id="Diário" className="relative bg-[#efe5d2] py-24 px-6">
      <div className="max-w-2xl mx-auto text-center mb-10">
        <p className="font-caveat text-[28px] text-[#c0392b]">querido diário,</p>
        <h2 className="font-instrument italic text-[44px] md:text-[60px] leading-[0.95] tracking-tight text-[#3b2614]">O que você não quer esquecer?</h2>
      </div>
      <div className="max-w-xl mx-auto bg-[#fdf6e6] p-8 shadow-[0_12px_32px_rgba(0,0,0,0.12)] rotate-[-0.6deg]"
        style={{ backgroundImage: "repeating-linear-gradient(transparent 0 27px, rgba(192,57,43,0.18) 27px 28px)" }}>
        <textarea value={entry} onChange={(e) => setEntry(e.target.value)} placeholder="Hoje me lembrei de..." rows={5}
          className="w-full bg-transparent outline-none resize-none font-caveat text-[24px] leading-[28px] text-[#3b2614] placeholder:text-[#3b2614]/40" />
        <div className="flex justify-between items-center mt-2">
          <span className="font-vt text-[12px] text-[#3b2614]/60">{entries.length} {entries.length === 1 ? "memória guardada" : "memórias guardadas"}</span>
          <button disabled={!entry.trim()} onClick={save} className="font-pixel text-[10px] bg-[#3b2614] text-[#fdf6e6] px-4 py-2 disabled:opacity-30 hover:bg-[#5a3a1f]">GUARDAR</button>
        </div>
      </div>

      {entries.length > 0 && (
        <div className="max-w-3xl mx-auto mt-12 grid sm:grid-cols-2 gap-4">
          {entries.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative bg-[#fdf6e6] p-4 shadow-md"
              style={{ transform: `rotate(${(i % 2 ? 0.8 : -0.6)}deg)`, backgroundImage: "repeating-linear-gradient(transparent 0 22px, rgba(192,57,43,0.12) 22px 23px)" }}
            >
              <p className="font-vt text-[12px] text-[#3b2614]/60">{e.date}</p>
              <p className="font-caveat text-[20px] leading-[24px] text-[#3b2614] whitespace-pre-wrap mt-1">{e.text}</p>
              <button onClick={() => remove(e.id)} className="absolute top-2 right-2 text-[#c0392b]/60 hover:text-[#c0392b] text-[14px]">✕</button>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}

export function Home() {
  const [decade, setDecade] = useState<DecadeKey>("90s");
  return (
    <>
      <Hero />
      <PolaroidWall />
      <DecadeSection decade={decade} onChange={setDecade} />
      <Mixtape />
      <Diary />
      <footer className="bg-[#1a0f08] text-[#fdf6e6]/60 text-center py-10 font-vt text-[16px]">
        saudade<span className="text-[#c0392b]">.</span> &nbsp;— &nbsp; rebobinando desde sempre
      </footer>
    </>
  );
}
