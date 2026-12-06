import { useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useLockScroll } from "../../hooks/useLockScroll";
import { cn } from "../../lib/cn";

export type Placement = "center" | "left" | "right" | "bottom";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  placement?: Placement;
  /** Tailwind width/size classes for the panel. */
  className?: string;
  hideTitle?: boolean;
  children: ReactNode;
}

function Panel({ onClose, title, placement, className, hideTitle, children }: Omit<ModalProps, "open">) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useLockScroll(true);
  useFocusTrap(ref, onClose);

  const dur = reduce ? 0 : 0.25;
  const initial =
    placement === "left"
      ? { x: "-100%" }
      : placement === "right"
        ? { x: "100%" }
        : placement === "bottom"
          ? { y: "100%" }
          : { opacity: 0, y: 12, scale: 0.98 };
  const shown = { x: 0, y: 0, opacity: 1, scale: 1 };

  const pos =
    placement === "left"
      ? "left-0 top-0 h-full w-[88%] max-w-sm"
      : placement === "right"
        ? "right-0 top-0 h-full w-[92%] max-w-md"
        : placement === "bottom"
          ? "bottom-0 left-0 right-0 max-h-[88vh] rounded-t-2xl"
          : "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-1.5rem)] max-h-[90vh] rounded-2xl";

  const wrapperPos = placement === "center" ? "" : "";
  return (
    <div className={cn("fixed inset-0 z-[70]", wrapperPos)}>
      <motion.div
        className="absolute inset-0 bg-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: dur }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn("absolute flex flex-col overflow-hidden bg-bg text-fg shadow-soft", pos, className)}
        initial={initial}
        animate={shown}
        exit={initial}
        transition={{ duration: dur, ease: "easeOut" }}
      >
        <div className={cn("flex items-center justify-between gap-4 border-b border-line px-5 py-3", hideTitle && "justify-end border-0")}>
          {!hideTitle && <h2 className="font-serif text-2xl">{title}</h2>}
          <button
            type="button"
            data-modal-close
            onClick={onClose}
            aria-label="Tutup"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </motion.div>
    </div>
  );
}

export function Modal({ open, ...rest }: ModalProps) {
  return createPortal(<AnimatePresence>{open && <Panel key="panel" placement="center" {...rest} />}</AnimatePresence>, document.body);
}
