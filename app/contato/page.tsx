import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SocialLinks } from "@/components/social-links";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contato",
  description: "Fale com a NexDrop sobre um novo site pelo WhatsApp, Instagram ou e-mail.",
  path: "/contato",
});

export default function ContactPage() {
  return (
    <main id="conteudo">
      <PageIntro eyebrow="Contato" title="Conte sobre o site que o seu negócio precisa." description="Diga o que o seu negócio faz, para quem atende e o que espera do site. Com isso, montamos a proposta." currentLabel="Contato" />
      <section className="section contact-section" aria-labelledby="contact-options-title">
        <div className="contact-copy"><p className="section-kicker">Próximo passo</p><h2 id="contact-options-title">Escolha o canal mais confortável para você.</h2><p>O WhatsApp é o caminho mais rápido. A primeira conversa não tem custo nem compromisso.</p></div>
        <SocialLinks className="contact-options" />
      </section>
      <section className="contact-note"><p className="section-kicker">O que acontece depois</p><p>Depois da conversa, você recebe uma proposta com escopo, prazo e valor. O trabalho só começa depois que você aprovar.</p></section>
    </main>
  );
}
