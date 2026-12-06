import { TriangleAlert } from "lucide-react";
import { Button } from "../ui/Button";

export function ErrorState({ title = "Terjadi kesalahan", text, onRetry }: { title?: string; text: string; onRetry?: () => void }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <TriangleAlert size={36} className="text-danger" aria-hidden="true" />
      <h2 className="mt-4 font-serif text-3xl">{title}</h2>
      <p className="mt-3 text-muted">{text}</p>
      {onRetry && (
        <Button className="mt-6" onClick={onRetry}>
          Coba lagi
        </Button>
      )}
    </div>
  );
}
