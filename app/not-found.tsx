import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada | Fora do Normal",
  description: "O endereço não existe ou foi movido. Volte para a leitura do trânsito.",
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
      <div className="max-w-xl rounded-xl border border-rule bg-surface p-6 sm:p-8">
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
          Esta página não existe.
        </h1>
        <p className="mt-2 text-[15px] leading-7 text-muted">
          O endereço pode ter mudado ou o link está incorreto. A leitura do
          trânsito continua na página inicial.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex h-9 items-center rounded-md bg-ink px-3.5 text-[13px] font-medium text-paper transition-colors hover:bg-accent"
        >
          Voltar para o início
        </Link>
      </div>
    </div>
  );
}
