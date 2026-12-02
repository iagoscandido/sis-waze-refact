import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 py-1 text-[15px] font-bold tracking-[-0.02em] text-ink"
          aria-label="Fora do Normal, página inicial"
        >
          fora do normal<span className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-4 text-[13px] text-muted">
          <span className="hidden items-center gap-1.5 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-live" />
            dados públicos
          </span>
          <a
            href="https://www.waze.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Waze, abre em nova aba"
            className="inline-flex min-h-6 items-center gap-1 py-1 font-medium text-ink transition-colors hover:text-accent"
          >
            Waze
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
