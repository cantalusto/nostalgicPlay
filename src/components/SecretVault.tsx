import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const FIRST_DATE = "18/01/2025";

export function openVault() {
  window.dispatchEvent(new Event("open-vault"));
}

export function SecretVault() {
  const [open, setOpen] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const [typed, setTyped] = useState("");
  const audioRef = useRef<AudioContext | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setTimeout(() => inputRef.current?.focus(), 150);
    };
    window.addEventListener("open-vault", handler);
    return () => window.removeEventListener("open-vault", handler);
  }, []);

  const onChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    let out = digits;
    if (digits.length > 2) out = digits.slice(0, 2) + "/" + digits.slice(2);
    if (digits.length > 4) out = digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
    setInput(out);
  };

  const submit = () => {
    if (input === FIRST_DATE) {
      setUnlocked(true);
      playMelody();
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
    }
  };

  const message =
    "Te amo, Hellena.\nNão trocaria você por nada do mundo.\n\nDe 18/01/2025\naté para sempre. ♡";

  useEffect(() => {
    if (!unlocked) return;
    setTyped("");
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(message.slice(0, i));
      if (i >= message.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, [unlocked]);

  const playMelody = () => {
    if (!audioRef.current) audioRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    const ctx = audioRef.current;
    if (ctx.state === "suspended") ctx.resume();
    // Sweet melody — C major arpeggio with reprise
    const notes = [60, 64, 67, 72, 76, 72, 67, 64, 60, 64, 67, 72];
    const tempo = 0.38;
    const start = ctx.currentTime + 0.1;
    notes.forEach((n, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 440 * Math.pow(2, (n - 69) / 12);
      const ts = start + i * tempo;
      gain.gain.setValueAtTime(0, ts);
      gain.gain.linearRampToValueAtTime(0.16, ts + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ts + tempo * 0.95);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ts);
      osc.stop(ts + tempo);
    });
  };

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setUnlocked(false);
      setInput("");
      setTyped("");
    }, 400);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "rgba(20,5,30,0.7)", backdropFilter: "blur(10px)" }}
        >
          {!unlocked ? (
            <motion.div
              key="vault"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={shake ? { x: [-10, 10, -8, 8, -4, 4, 0], scale: 1, opacity: 1 } : { scale: 1, opacity: 1, x: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={shake ? { duration: 0.5 } : { duration: 0.3 }}
              className="bg-[#fdf6e6] rounded-2xl p-8 max-w-md w-full text-center shadow-2xl border-4 border-[#ff66a3]"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="text-5xl mb-3"
              >
                💌
              </motion.div>
              <h2 className="font-instrument italic text-[36px] text-[#3b2614] leading-tight">um cofre só seu</h2>
              <p className="font-caveat text-[22px] text-[#c0392b] mt-1">para quem souber a data certa…</p>
              <p className="font-sans text-[13px] text-[#3b2614]/70 mt-4">Digite o dia em que tudo começou</p>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="DD/MM/AAAA"
                inputMode="numeric"
                className="mt-3 w-full text-center font-vt text-[30px] tracking-wider px-4 py-3 bg-white border-2 border-[#3b2614]/30 rounded-md focus:outline-none focus:border-[#ff66a3]"
              />
              {shake && (
                <p className="font-caveat text-[20px] text-[#c0392b] mt-2 italic">essa não é a data… tenta de novo, amor ♡</p>
              )}
              <div className="flex gap-2 justify-center mt-5">
                <button
                  onClick={submit}
                  className="font-pixel text-[10px] bg-[#ff66a3] text-white px-5 py-3 hover:bg-[#e84d8e] shadow-md"
                >
                  DESTRANCAR
                </button>
                <button
                  onClick={close}
                  className="font-pixel text-[10px] bg-[#3b2614]/15 text-[#3b2614] px-4 py-3 hover:bg-[#3b2614]/25"
                >
                  cancelar
                </button>
              </div>
              <p className="font-caveat text-[16px] text-[#3b2614]/40 mt-4">dica: foi quando me apaixonei.</p>
            </motion.div>
          ) : (
            <SurpriseScreen typed={typed} onClose={close} />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SurpriseScreen({ typed, onClose }: { typed: string; onClose: () => void }) {
  const items = useMemo(
    () =>
      Array.from({ length: 36 }).map(() => ({
        left: Math.random() * 100,
        duration: 6 + Math.random() * 10,
        delay: -Math.random() * 12,
        size: 18 + Math.random() * 38,
        drift: (Math.random() - 0.5) * 120,
        emoji: ["💖", "💕", "💗", "💞", "🐱", "😻", "🥰", "🌸", "✨"][Math.floor(Math.random() * 9)],
      })),
    []
  );
  const cats = useMemo(() => {
    const stamp = Date.now();
    return Array.from({ length: 6 }).map((_, i) => `https://cataas.com/cat?width=320&height=320&type=square&_r=${stamp}_${i}`);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full h-full max-w-5xl max-h-[92vh] flex flex-col items-center overflow-y-auto rounded-3xl"
      style={{
        background: "linear-gradient(180deg, #ffd5e5 0%, #ffb1cf 45%, #ffe5b1 100%)",
        boxShadow: "0 20px 80px rgba(255,100,150,0.5)",
      }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {items.map((h, i) => (
          <span
            key={i}
            className="absolute select-none"
            style={{
              left: `${h.left}%`,
              bottom: "-10%",
              fontSize: h.size,
              animation: `float-up ${h.duration}s linear infinite`,
              animationDelay: `${h.delay}s`,
              ["--drift" as string]: `${h.drift}px`,
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>

      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#c0392b] font-bold text-lg backdrop-blur shadow"
      >
        ×
      </button>

      <div className="relative z-10 text-center px-6 py-10 max-w-2xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: [0, -8, 8, 0] }}
          transition={{ duration: 1.1, type: "spring" }}
          className="text-6xl mb-2"
        >
          💗
        </motion.div>
        <h1 className="font-instrument italic text-[44px] md:text-[64px] leading-[0.95] text-[#5e0a40]">
          para a Hellena ♡
        </h1>
        <p className="font-caveat text-[26px] text-[#5e0a40]/80 mt-1">do Lucas, com tudo que sou</p>

        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-6 mx-auto inline-block bg-[#fdf6e6] p-3 pb-14 shadow-[0_18px_40px_rgba(94,10,64,0.35)] max-w-[320px]"
        >
          <img
            src="/nos.jpg"
            alt="nós dois"
            className="block w-full aspect-square object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = "none";
              const next = (e.currentTarget.nextElementSibling as HTMLElement);
              if (next) next.style.display = "flex";
            }}
          />
          <div
            className="hidden w-full aspect-square items-center justify-center bg-gradient-to-br from-[#ffd5e5] to-[#ffb1cf] text-[#5e0a40] font-caveat text-[20px] text-center px-4"
          >
            (coloque a foto em<br/>public/nos.jpg)
          </div>
          <p className="absolute bottom-3 left-0 right-0 text-center font-caveat text-[24px] text-[#3b2614] leading-none">
            18 / 01 / 2025 ♡
          </p>
          <motion.span
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-3 -right-3 text-3xl drop-shadow"
          >
            💗
          </motion.span>
        </motion.div>

        <div className="mt-6 bg-white/85 rounded-2xl p-6 shadow-lg backdrop-blur border border-white">
          <p className="font-caveat text-[26px] md:text-[30px] text-[#3b2614] whitespace-pre-line leading-tight min-h-[180px]">
            {typed}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              className="inline-block w-2 h-7 bg-[#ff66a3] ml-1 align-middle"
            />
          </p>
        </div>

        <p className="font-caveat text-[24px] text-[#5e0a40] mt-8">e claro, gatinhos fofos pra você ↓</p>
        <div className="grid grid-cols-3 gap-3 mt-3">
          {cats.map((src, i) => (
            <motion.img
              key={i}
              src={src}
              alt="gatinho fofo"
              loading="lazy"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className="rounded-lg shadow-md aspect-square object-cover bg-white p-1"
              style={{ transform: `rotate(${i % 2 ? 2.5 : -2.5}deg)` }}
            />
          ))}
        </div>

        <p className="font-instrument italic text-[28px] text-[#5e0a40] mt-10">
          obrigado por existir.
        </p>
        <p className="font-caveat text-[22px] text-[#5e0a40]/70">— e por ler até aqui.</p>
        <div className="h-10" />
      </div>
    </motion.div>
  );
}
