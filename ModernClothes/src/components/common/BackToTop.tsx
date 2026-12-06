import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0 })}
      className="fixed bottom-20 right-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-line bg-bg shadow-soft hover:bg-surface-2 md:bottom-6"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
