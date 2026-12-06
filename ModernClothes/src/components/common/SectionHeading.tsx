import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface Props {
  eyebrow?: string;
  title: string;
  linkLabel?: string;
  linkTo?: string;
}

export function SectionHeading({ eyebrow, title, linkLabel, linkTo }: Props) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
        <h2 className="text-3xl sm:text-4xl">{title}</h2>
      </div>
      {linkLabel && linkTo && (
        <Link to={linkTo} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-medium hover:text-accent">
          {linkLabel} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
