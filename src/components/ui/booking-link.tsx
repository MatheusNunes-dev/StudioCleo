import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { bookingHref } from "@/lib/links";

const variants = {
  dark: "bg-marrom text-branco hover:bg-marrom-escuro",
  light: "bg-creme text-tinta hover:bg-areia",
};

interface BookingLinkProps {
  children: ReactNode;
  /** Identifica a origem do clique em ferramentas de análise (data-cta). */
  source: string;
  variant?: keyof typeof variants;
  compact?: boolean;
}

export function BookingLink({ children, source, variant = "dark", compact = false }: BookingLinkProps) {
  const external = siteConfig.whatsapp !== null;
  return (
    <a
      href={bookingHref}
      data-cta={source}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex min-h-11 items-center justify-center text-center text-sm font-medium tracking-[0.03em] transition-colors ${
        compact ? "whitespace-nowrap px-4 sm:px-5" : "px-9 py-4"
      } ${variants[variant]}`}
    >
      {children}
    </a>
  );
}
