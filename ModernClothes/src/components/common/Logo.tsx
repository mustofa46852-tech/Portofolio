import { Link } from "react-router-dom";
import { cn } from "../../lib/cn";

interface Props {
  /** Tailwind height class. Width follows the native proportion (512x150), never stretched. */
  heightClass?: string;
  linked?: boolean;
  className?: string;
  priority?: boolean;
}

const ALT = "ModernClothes — Trendy Fashion for Everyone.";

/**
 * Official logo, two theme variants of the same artwork (shape and proportion unchanged):
 * light mode uses the original colours; dark mode recolours only the dark-navy pixels to
 * off-white so the wordmark stays readable without a white box behind it.
 */
export function Logo({ heightClass = "h-10", linked = true, className, priority = false }: Props) {
  const common = {
    width: 512,
    height: 150,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
  };
  const img = (
    <span className={cn("inline-flex items-center", className)}>
      <img src={`${import.meta.env.BASE_URL}images/logo/modernclothes-logo.png`} alt={ALT} {...common} className={cn("w-auto object-contain dark:hidden", heightClass)} />
      <img src={`${import.meta.env.BASE_URL}images/logo/modernclothes-logo-dark.png`} alt={ALT} {...common} className={cn("hidden w-auto object-contain dark:block", heightClass)} />
    </span>
  );
  if (!linked) return img;
  return (
    <Link to="/" aria-label="ModernClothes — Beranda" className="inline-flex">
      {img}
    </Link>
  );
}
