const linkClassName =
  "font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 text-[13px] leading-6 text-muted sm:flex-row sm:items-end sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p>
            Dados fornecidos pelo{" "}
            <a
              href="https://www.waze.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Waze, abre em nova aba"
              className={linkClassName}
            >
              Waze
            </a>
            . Atualização automática a cada dois minutos.
          </p>
          <p>Projeto independente, sem vínculo com o Waze.</p>
        </div>

        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>
            Feito por{" "}
            <span className="font-medium text-ink">
              Iago da Silva Candido
            </span>
          </span>
          <a
            href="https://github.com/iagoscandido"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Iago, abre em nova aba"
            className={linkClassName}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/iago-da-silva-candido/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Iago, abre em nova aba"
            className={linkClassName}
          >
            LinkedIn
          </a>
          <a
            href="mailto:iago.scandido3@gmail.com"
            aria-label="Enviar email para Iago"
            className={linkClassName}
          >
            Email
          </a>
        </p>
      </div>
    </footer>
  );
}
