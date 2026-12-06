import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "../common/Logo";
import { STORE } from "../../config/store";

function shouldShow(): boolean {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  } catch {
    return false;
  }
  return true;
}

/** Cinematic minimalist intro: plays on every page load/refresh, skippable, never blocks the store. */
export function OpeningAnimation() {
  const [visible, setVisible] = useState(shouldShow);

  useEffect(() => {
    if (!visible) return;
    const done = window.setTimeout(() => setVisible(false), 2900);
    const failsafe = window.setTimeout(() => setVisible(false), 4500);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setVisible(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(done);
      window.clearTimeout(failsafe);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="presentation"
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          onClick={() => setVisible(false)}
        >
          <motion.div
            aria-hidden="true"
            className="absolute h-[70vmin] w-[70vmin] rounded-full bg-brand-gradient opacity-20 blur-3xl"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.1, opacity: 0.22 }}
            transition={{ duration: 2.6, ease: "easeOut" }}
          />
          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.div initial={{ opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, ease: "easeOut" }}>
              <Logo linked={false} heightClass="h-20 sm:h-28" priority />
            </motion.div>
            <motion.p
              className="mt-6 font-serif text-xl tracking-wide text-muted sm:text-2xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8 }}
            >
              {STORE.tagline}
            </motion.p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={(e) => {
              e.stopPropagation();
              setVisible(false);
            }}
            className="absolute bottom-8 right-6 min-h-11 rounded-full border border-line bg-bg/80 px-5 text-sm font-medium backdrop-blur hover:bg-surface-2"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
