import { motion, useMotionValue } from "motion/react";
import { Bubbles } from "../components/Bubbles";
import { useEffect, useState } from "react";

const FISH = ["🐠", "🐟", "🐡", "🦈", "🐙", "🦑", "🐢", "🪼"];
const SMILEYS = ["😊", "😎", "😋", "🥰", "😜", "🤪", "😇", "🤩", "😍", "😏", "🥺", "🤔"];

type Sticker = { id: number; emoji: string; x: number; y: number };
const KEY = "nostalgic.aero.stickers";

export function Aero() {
  const [pop, setPop] = useState<{ id: number; x: number; y: number }[]>([]);
  const [stickers, setStickers] = useState<Sticker[]>(() => {
    try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
  });
  const [picked, setPicked] = useState("😊");

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(stickers)); }, [stickers]);

  const spawnPop = (e: React.MouseEvent) => {
    const id = Date.now() + Math.random();
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setPop((p) => [...p, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setPop((p) => p.filter((b) => b.id !== id)), 600);
  };

  const placeSticker = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setStickers((s) => [...s, { id: Date.now(), emoji: picked, x: e.clientX - r.left - 24, y: e.clientY - r.top - 24 }]);
  };
  const moveSticker = (id: number, x: number, y: number) =>
    setStickers((s) => s.map((st) => (st.id === id ? { ...st, x, y } : st)));
  const removeSticker = (id: number) =>
    setStickers((s) => s.filter((st) => st.id !== id));

  return (
    <div className="relative min-h-screen aero-sky overflow-hidden pt-24">
      <Bubbles count={28} />

      <div className="absolute inset-0 pointer-events-none">
        {FISH.map((f, i) => (
          <motion.span
            key={i}
            initial={{ x: -100, y: 100 + i * 70 }}
            animate={{ x: ["-10vw", "110vw"] }}
            transition={{ duration: 18 + i * 3, repeat: Infinity, ease: "linear", delay: i * 2 }}
            className="absolute text-4xl drop-shadow-lg"
            style={{ top: `${10 + i * 9}%` }}
          >
            {f}
          </motion.span>
        ))}
      </div>

      <section className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <p className="font-caveat text-[28px] text-white/90 drop-shadow">welcome to</p>
        <h1 className="font-instrument italic text-[56px] md:text-[88px] leading-[0.9] shimmer-text drop-shadow-lg">
          Aquário Aero
        </h1>
        <p className="text-white/95 max-w-xl mx-auto mt-2 drop-shadow text-[16px]">
          Vidro, água, grama. Estoure bolhas. Decore o aquário com smileys que ficam guardados.
        </p>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto mt-10 px-6 grid md:grid-cols-2 gap-4">
        <motion.div whileHover={{ y: -3 }} onClick={spawnPop} className="glass rounded-2xl p-6 cursor-pointer relative overflow-hidden min-h-[260px]">
          <p className="font-instrument italic text-[28px] text-[#0a3a6b]">Bolhas</p>
          <p className="text-[13px] text-[#0a3a6b]/70">clique em qualquer lugar deste card</p>
          {pop.map((b) => (
            <motion.span
              key={b.id}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute w-8 h-8 rounded-full pointer-events-none"
              style={{
                left: b.x - 16, top: b.y - 16,
                background: "radial-gradient(circle at 30% 30%, white, rgba(120,200,255,0.4) 60%, transparent)",
                border: "1px solid rgba(255,255,255,0.6)",
              }}
            />
          ))}
        </motion.div>

        <div className="glass-dark rounded-2xl p-6 min-h-[260px]">
          <p className="font-instrument italic text-[28px]">Pegar smiley</p>
          <p className="text-[12px] opacity-80">escolha e clique no aquário abaixo pra colar</p>
          <div className="grid grid-cols-6 gap-2 mt-3">
            {SMILEYS.map((e) => (
              <button
                key={e}
                onClick={() => setPicked(e)}
                className={`text-3xl p-1 rounded-md transition-all ${picked === e ? "bg-white/30 ring-2 ring-white/70" : "hover:bg-white/10"}`}
              >
                {e}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => setStickers([])} className="aero-btn aero-btn-orange text-[12px] !px-4 !py-1.5">Limpar aquário</button>
          </div>
        </div>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto mt-6 px-6">
        <p className="text-white/95 text-[13px] mb-2 drop-shadow">↓ aquário · clique pra colar {picked}, arraste pra mover, clique no × pra remover</p>
        <div
          onClick={placeSticker}
          className="relative h-[420px] glass rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(180deg, rgba(70,170,230,0.4), rgba(170,220,180,0.5))",
            cursor: "crosshair",
          }}
        >
          {stickers.map((s) => (
            <DraggableSticker key={s.id} s={s} onMove={moveSticker} onRemove={removeSticker} />
          ))}
          {stickers.length === 0 && (
            <p className="absolute inset-0 flex items-center justify-center text-white/80 italic font-caveat text-[26px] drop-shadow pointer-events-none">
              clique pra colar seu primeiro smiley...
            </p>
          )}
        </div>
      </section>

      <section className="relative z-10 max-w-4xl mx-auto my-12 px-6">
        <div className="glass rounded-2xl p-8">
          <h2 className="font-instrument italic text-[36px] text-[#0a3a6b]">Manifesto Frutiger Aero</h2>
          <p className="text-[14px] text-[#0a3a6b]/85 mt-3 max-w-2xl">
            Tudo brilha. Tudo é vidro, água, e ecologia otimista. O futuro era próximo, vinha com pingos d'água
            no logotipo e peixes no protetor de tela. A internet ainda era bonita.
          </p>
          <div className="mt-6 flex gap-3 flex-wrap">
            <button className="aero-btn">Continuar</button>
            <button className="aero-btn aero-btn-green">Salvar</button>
            <button className="aero-btn aero-btn-orange">Mais detalhes</button>
          </div>
        </div>
      </section>

      <div className="h-24" />
    </div>
  );
}

function DraggableSticker({ s, onMove, onRemove }: { s: Sticker; onMove: (id: number, x: number, y: number) => void; onRemove: (id: number) => void }) {
  const x = useMotionValue(s.x);
  const y = useMotionValue(s.y);
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={{ left: 0, top: 0, right: 1000, bottom: 380 }}
      onDragEnd={() => onMove(s.id, x.get(), y.get())}
      onClick={(e) => e.stopPropagation()}
      style={{ x, y, position: "absolute", left: 0, top: 0 }}
      className="group cursor-grab active:cursor-grabbing select-none"
    >
      <span className="text-5xl drop-shadow-md">{s.emoji}</span>
      <button
        onClick={(e) => { e.stopPropagation(); onRemove(s.id); }}
        className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#c0392b] text-white text-[10px] opacity-0 group-hover:opacity-100"
      >×</button>
    </motion.div>
  );
}
