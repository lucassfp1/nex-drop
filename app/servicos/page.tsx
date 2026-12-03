import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { projects } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";
import { NewTabHint } from "@/components/new-tab-hint";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Serviços de criação de sites",
  description: "Estrutura, textos, layout para celular, WhatsApp, estrutura técnica para o Google e publicação: o que entra em um site da NexDrop.",
  path: "/servicos",
});

const deliverables = [
  ["Estrutura e textos", "Definimos quais páginas o site precisa e organizamos os textos para explicar o que você faz e como contratar."],
  ["Layout para celular e computador", "Criado a partir da sua marca e revisado em celular, tablet e computador antes da publicação."],
  ["WhatsApp e contatos", "Botão de WhatsApp com mensagem pronta, fixo no celular, e links para Instagram e e-mail quando fizer sentido."],
  ["Estrutura técnica para o Google", "Títulos, descrições, sitemap e marcação técnica para as páginas serem lidas e indexadas. Posição nos resultados não é garantida."],
  ["Domínio e hospedagem", "Ajudamos a escolher e configurar. As contas podem ficar registradas em nome do seu negócio."],
  ["Publicação", "Revisão final com você e site no ar no seu domínio."],
];

export default function ServicesPage() {
  return (
    <main id="conteudo">
      <PageIntro eyebrow="Serviços" title="O que a NexDrop faz no seu site." description="Da organização dos textos à publicação: o necessário para o site ficar no ar e levar o cliente até o seu WhatsApp." currentLabel="Serviços" />
      <section className="section service-deliverables" aria-labelledby="deliverables-title">
        <div className="section-heading split-heading">
          <div><p className="section-kicker">Escopo</p><h2 id="deliverables-title">O que pode entrar no seu site.</h2></div>
          <p>O que entra em cada site é definido na primeira conversa e aparece por escrito na proposta.</p>
        </div>
        <div className="deliverables-list">
          {deliverables.map(([title, text]) => (
            <article key={title}><div><h3>{title}</h3><p>{text}</p></div><Check aria-hidden="true" /></article>
          ))}
        </div>
        <div className="internal-links-panel">
          {projects.length > 0 ? (
            <>
              <p>Quer ver como essa abordagem aparece na prática?</p>
              <Link className="text-link" href="/projetos">Conheça os projetos da NexDrop <ArrowRight aria-hidden="true" /></Link>
            </>
          ) : (
            <>
              <p>Quer entender o que faz sentido para o seu negócio?</p>
              <Link className="text-link" href="/contato">Fale com a NexDrop <ArrowRight aria-hidden="true" /></Link>
            </>
          )}
        </div>
      </section>
      <section className="compact-cta"><h2>Vamos conversar sobre o seu site?</h2><a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Falar no WhatsApp <ArrowUpRight aria-hidden="true" /><NewTabHint /></a></section>
    </main>
  );
}
