import Link from "next/link";
import { AlertTriangleIcon, RefreshIcon } from "@/components/icons";

export function FeedError({ message }: { message: string }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
      <div className="max-w-xl rounded-xl border border-rule bg-surface p-6 sm:p-8">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-critical/10 text-critical">
          <AlertTriangleIcon className="h-5 w-5" />
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-ink">
          Não foi possível carregar os dados
        </h1>
        <p className="mt-2 text-[15px] leading-7 text-muted">
          {message} A fonte do Waze pode estar temporariamente indisponível.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-9 items-center gap-2 rounded-md bg-ink px-3.5 text-[13px] font-medium text-paper transition-colors hover:bg-accent"
        >
          <RefreshIcon className="h-4 w-4" />
          Tentar novamente
        </Link>
      </div>
    </div>
  );
}
