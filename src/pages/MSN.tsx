import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bubbles } from "../components/Bubbles";
import { openVault } from "../components/SecretVault";

type Status = "online" | "away" | "busy" | "offline";
type Contact = { id: string; name: string; mood: string; status: Status; color: string };

const CONTACTS: Contact[] = [
  { id: "helleninha", name: "helleninha do vg ♡", mood: "(L) Avril Lavigne — Complicated", status: "online", color: "#ff66a3" },
  { id: "lucas", name: "•·.·´¯`·.·• LucaS •·.·´¯`·.·•", mood: "estudando matemática :(", status: "busy", color: "#56ab2f" },
  { id: "bia", name: "Bia™ [Σ ♥ R]", mood: "saudades de quem não volta", status: "away", color: "#c084fc" },
  { id: "joao", name: "j0ãão zikA", mood: "no fliperama, volto ja", status: "online", color: "#ff8a00" },
  { id: "mae", name: "Mãe", mood: "desligue esse computador", status: "online", color: "#1f72c4" },
  { id: "carla", name: "carlinha xD", mood: "💿 ouvindo cd da xuxa", status: "offline", color: "#888" },
];

const EMOTICONS: Record<string, string> = {
  ":)": "🙂", ":D": "😄", ":(": "🙁", ";)": "😉", ":P": "😛",
  "(L)": "❤️", "(H)": "😎", "(Y)": "👍", "(N)": "👎", "(*)": "⭐",
  "(F)": "🌹", "(K)": "💋", "(6)": "😈",
};

function transformText(s: string) {
  let out = s;
  for (const [k, v] of Object.entries(EMOTICONS)) {
    out = out.split(k).join(v);
  }
  return out;
}

const STATUS_COLORS: Record<Status, string> = {
  online: "#56ab2f",
  away: "#ff8a00",
  busy: "#c0392b",
  offline: "#9aa0a6",
};

type ChatLine = { from: "me" | "them"; text: string; nudge?: boolean };

const SCRIPTS: Record<string, string[]> = {
  helleninha: ["oi sumido", "td bem? :)", "voce ta ouvindo musica?", "manda um link aí (L)"],
  lucas: ["fala mano", "vamo joga cs 1.6 ?", "5 e 30 no lan house", "(Y)"],
  bia: ["olá... ", "tava pensando em vc", "lembra do baile de formatura?", "(F)"],
  joao: ["fmz mano", "achei R$2 no chao haha", "passa la em casa", ":D"],
  mae: ["filho", "desce pra jantar", "AGORA"],
  carla: ["..."],
};

export function MSN() {
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [myStatus, setMyStatus] = useState<Status>("online");
  const [active, setActive] = useState<Contact | null>(null);
  const [lines, setLines] = useState<Record<string, ChatLine[]>>({});
  const [draft, setDraft] = useState("");
  const [nudging, setNudging] = useState(false);
  const [theyTyping, setTheyTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: 99999, behavior: "smooth" });
  }, [lines, active, theyTyping]);

  const openChat = (c: Contact) => {
    setActive(c);
    if (!lines[c.id]) {
      setTheyTyping(true);
      setTimeout(() => {
        const script = SCRIPTS[c.id] ?? ["..."];
        setLines((p) => ({ ...p, [c.id]: [{ from: "them", text: script[0] }] }));
        setTheyTyping(false);
      }, 1200);
    }
  };

  const send = () => {
    if (!active || !draft.trim()) return;
    const id = active.id;
    const text = draft;
    setLines((p) => ({ ...p, [id]: [...(p[id] ?? []), { from: "me", text }] }));
    setDraft("");

    // 🤫 Secret trigger — qualquer mensagem dela com "mijar" abre o cofre
    if (/mij/i.test(text)) {
      setTimeout(() => openVault(), 700);
      return;
    }
    // Reply
    const script = SCRIPTS[id] ?? ["legal", "uhum", "(Y)"];
    const used = (lines[id]?.filter((l) => l.from === "them").length ?? 0) + 1;
    const reply = script[Math.min(used, script.length - 1)];
    setTheyTyping(true);
    setTimeout(() => {
      setLines((p) => ({ ...p, [id]: [...(p[id] ?? []), { from: "them", text: reply }] }));
      setTheyTyping(false);
    }, 900 + Math.random() * 800);
  };

  const sendNudge = () => {
    if (!active) return;
    setNudging(true);
    setLines((p) => ({ ...p, [active.id]: [...(p[active.id] ?? []), { from: "me", text: "*chamou sua atenção*", nudge: true }] }));
    setTimeout(() => setNudging(false), 700);
  };

  const insertEmoticon = (k: string) => setDraft((d) => d + k);

  return (
    <div className="relative min-h-screen aero-sky overflow-hidden pt-24 pb-16 px-4">
      <Bubbles count={22} />

      {!signedIn ? (
        <div className="relative z-10 max-w-md mx-auto mt-12">
          <div className="glass rounded-2xl p-8 text-center">
            <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-b from-[#a8e063] to-[#56ab2f] flex items-center justify-center shadow-lg mb-4 wobble">
              <span className="text-4xl">😊</span>
            </div>
            <h1 className="font-instrument italic text-[42px] text-[#0a3a6b] leading-none">Windows Live Messenger</h1>
            <p className="font-sans text-[13px] text-[#0a3a6b]/70 mt-1 mb-6">Esteja sempre conectado.</p>

            <div className="text-left space-y-3">
              <label className="block">
                <span className="text-[12px] text-[#0a3a6b]/80">Endereço de e-mail</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@hotmail.com"
                  className="w-full mt-1 rounded-md border border-[#0a3a6b]/30 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fa9e8]"
                />
              </label>
              <label className="block">
                <span className="text-[12px] text-[#0a3a6b]/80">Senha</span>
                <input
                  value={pwd}
                  onChange={(e) => setPwd(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="w-full mt-1 rounded-md border border-[#0a3a6b]/30 bg-white/80 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fa9e8]"
                />
              </label>
              <label className="flex items-center gap-2 text-[12px] text-[#0a3a6b]/80">
                <input type="checkbox" defaultChecked /> Lembrar-me
              </label>
            </div>

            <button onClick={() => setSignedIn(true)} className="aero-btn aero-btn-green w-full mt-6">
              Entrar
            </button>
            <p className="text-[11px] text-[#0a3a6b]/60 mt-3">dica: qualquer coisa funciona ;)</p>
          </div>
        </div>
      ) : (
        <div className="relative z-10 max-w-5xl mx-auto grid md:grid-cols-[320px_1fr] gap-4">
          {/* Contacts window */}
          <div className="glass rounded-xl overflow-hidden">
            <div className="msn-header px-4 py-2 flex items-center justify-between">
              <span className="font-semibold text-[13px]">Contatos</span>
              <span className="text-[11px] opacity-90">{CONTACTS.filter(c => c.status !== "offline").length} online</span>
            </div>
            <div className="px-4 py-3 border-b border-white/40 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ffd56b] to-[#ff8a00] flex items-center justify-center text-2xl shadow-inner">
                😎
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-[#0a3a6b] leading-tight">Você</p>
                <select
                  value={myStatus}
                  onChange={(e) => setMyStatus(e.target.value as Status)}
                  className="text-[11px] bg-white/70 rounded px-1 py-0.5 border border-white/60"
                >
                  <option value="online">● Online</option>
                  <option value="away">● Ausente</option>
                  <option value="busy">● Ocupado</option>
                  <option value="offline">● Offline</option>
                </select>
              </div>
            </div>
            <ul className="max-h-[480px] overflow-y-auto">
              {CONTACTS.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => openChat(c)}
                    disabled={c.status === "offline"}
                    className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-white/40 transition-colors text-left ${
                      active?.id === c.id ? "bg-white/55" : ""
                    } ${c.status === "offline" ? "opacity-50" : ""}`}
                  >
                    <div className="relative">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-base shadow-inner" style={{ background: c.color }}>
                        🙂
                      </div>
                      <span
                        className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white"
                        style={{ background: STATUS_COLORS[c.status] }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-[#0a3a6b] truncate">{c.name}</p>
                      <p className="text-[11px] text-[#0a3a6b]/60 italic truncate">{c.mood}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Chat window */}
          <div className={`glass rounded-xl overflow-hidden flex flex-col ${nudging ? "nudge" : ""}`}>
            {!active ? (
              <div className="flex-1 flex items-center justify-center text-center p-10 min-h-[400px]">
                <div>
                  <p className="font-instrument italic text-[32px] text-[#0a3a6b]">Quem está online?</p>
                  <p className="text-[13px] text-[#0a3a6b]/70 mt-2">Clique em um contato para começar a conversar.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="msn-header px-4 py-2 flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold leading-tight">{active.name}</p>
                    <p className="text-[11px] opacity-90 italic">{active.mood}</p>
                  </div>
                  <button onClick={() => setActive(null)} className="w-6 h-6 rounded-sm bg-white/20 hover:bg-white/40 text-[12px]">×</button>
                </div>

                <div ref={chatRef} className="flex-1 p-4 space-y-2 overflow-y-auto bg-white/30 min-h-[320px] max-h-[420px]">
                  <AnimatePresence>
                    {(lines[active.id] ?? []).map((l, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[13px]"
                      >
                        {l.nudge ? (
                          <p className="text-center italic text-[#c0392b] text-[12px]">— {transformText(l.text)} —</p>
                        ) : (
                          <p>
                            <span className="font-semibold" style={{ color: l.from === "me" ? "#1f72c4" : active.color }}>
                              {l.from === "me" ? "Você" : active.name.split(" ")[0]} diz:
                            </span>{" "}
                            <span className="text-[#0a3a6b]">{transformText(l.text)}</span>
                          </p>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {theyTyping && (
                    <p className="text-[11px] italic text-[#0a3a6b]/60">{active.name.split(" ")[0]} está digitando…</p>
                  )}
                </div>

                <div className="border-t border-white/50 p-2 bg-white/30">
                  <div className="flex items-center gap-1 mb-2 flex-wrap">
                    {Object.keys(EMOTICONS).map((k) => (
                      <button
                        key={k}
                        onClick={() => insertEmoticon(k)}
                        title={k}
                        className="text-[15px] px-1 hover:bg-white/60 rounded"
                      >
                        {EMOTICONS[k]}
                      </button>
                    ))}
                    <span className="mx-1 text-[#0a3a6b]/40">|</span>
                    <button onClick={sendNudge} className="text-[11px] font-semibold text-[#c0392b] hover:underline">
                      ⚡ Nudge
                    </button>
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && send()}
                      placeholder="digite sua mensagem..."
                      className="flex-1 rounded-md border border-[#0a3a6b]/30 bg-white/90 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4fa9e8]"
                      style={{ fontFamily: "Comic Sans MS, Comic Sans, cursive" }}
                    />
                    <button onClick={send} className="aero-btn aero-btn-green text-[12px] px-4">Enviar</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
