import type { ReactNode } from "react";
import { LinkButton } from "../ui/Button";

interface Props {
  icon: ReactNode;
  title: string;
  text: string;
  actionLabel?: string;
  actionTo?: string;
  children?: ReactNode;
}

export function EmptyState({ icon, title, text, actionLabel, actionTo, children }: Props) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <div className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-surface-2 text-accent" aria-hidden="true">
        {icon}
      </div>
      <h2 className="font-serif text-3xl">{title}</h2>
      <p className="mt-3 text-muted">{text}</p>
      {actionLabel && actionTo && (
        <LinkButton to={actionTo} className="mt-6">
          {actionLabel}
        </LinkButton>
      )}
      {children}
    </div>
  );
}
