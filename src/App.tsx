import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { SecretVault } from "./components/SecretVault";
import { Home } from "./pages/Home";
import { MSN } from "./pages/MSN";
import { Desktop } from "./pages/Desktop";
import { Aero } from "./pages/Aero";

export type Page = "home" | "msn" | "desktop" | "aero";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  return (
    <>
      <Navbar page={page} setPage={setPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {page === "home" && <Home />}
          {page === "msn" && <MSN />}
          {page === "desktop" && <Desktop />}
          {page === "aero" && <Aero />}
        </motion.div>
      </AnimatePresence>
      <SecretVault />
    </>
  );
}
