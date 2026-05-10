import { motion } from "motion/react";
import type { Page } from "../App";
import { openVault } from "./SecretVault";

const PAGES: { key: Page; label: string }[] = [
  { key: "home", label: "Início" },
  { key: "msn", label: "MSN" },
  { key: "desktop", label: "Desktop" },
  { key: "aero", label: "Aquário" },
];

export function Navbar({ page, setPage }: { page: Page; setPage: (p: Page) => void }) {
  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 pointer-events-none">
      <nav className="pointer-events-auto glass rounded-full flex items-center justify-between px-5 py-2">
        <div className="flex items-center gap-1">
          <button onClick={() => setPage("home")} className="font-instrument text-[26px] tracking-tight text-[#0a3a6b] leading-none">
            saudade<span className="text-[#c0392b]">.</span>
          </button>
          <motion.button
            onClick={(e) => { e.stopPropagation(); openVault(); }}
            animate={{ scale: [1, 1.18, 1], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            title="..."
            className="text-[12px] leading-none ml-0.5 text-[#ff66a3] hover:text-[#e84d8e] cursor-pointer"
            aria-label="cofre secreto"
          >
            ♡
          </motion.button>
        </div>
        <div className="hidden md:flex gap-1">
          {PAGES.map((p) => {
            const active = p.key === page;
            return (
              <button
                key={p.key}
                onClick={() => setPage(p.key)}
                className={`font-sans text-[13px] px-4 py-1.5 rounded-full transition-all ${
                  active
                    ? "bg-white/70 text-[#0a3a6b] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_rgba(0,40,90,0.2)]"
                    : "text-[#0a3a6b]/80 hover:bg-white/40"
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <button onClick={() => setPage("msn")} className="aero-btn aero-btn-green text-[13px] px-4 py-1.5">
          Entrar online
        </button>
      </nav>
    </div>
  );
}
