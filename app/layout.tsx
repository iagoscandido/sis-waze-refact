import type { Metadata } from "next";
import { overpass, overpassMono } from "./fonts";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Fora do Normal | Trânsito no Rio de Janeiro",
  description:
    "Trechos com trânsito fora do normal na região metropolitana do Rio de Janeiro, com dados públicos do Waze.",
  authors: [
    {
      name: "Iago da Silva Candido",
      url: "https://github.com/iagoscandido",
    },
  ],
  creator: "Iago da Silva Candido",
  publisher: "Iago da Silva Candido",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${overpass.variable} ${overpassMono.variable}`}
    >
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <div className="flex min-h-dvh flex-col">
          <SiteHeader />
          <main id="conteudo" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
