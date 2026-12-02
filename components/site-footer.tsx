export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-[13px] leading-6 text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          Dados fornecidos pelo{" "}
          <a
            href="https://www.waze.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Waze, abre em nova aba"
            className="font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            Waze
          </a>
          . Atualização automática a cada dois minutos.
        </p>
        <p>Projeto independente, sem vínculo com o Waze.</p>
      </div>
    </footer>
  );
}
