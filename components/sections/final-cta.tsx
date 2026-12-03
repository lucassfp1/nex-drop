import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { NewTabHint } from "@/components/new-tab-hint";
import { whatsappUrl } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="final-cta" aria-labelledby="final-cta-title">
      <Reveal>
        <p className="section-kicker">Próximo passo</p>
        <h2 id="final-cta-title">Conte sobre o seu negócio pelo WhatsApp.<span>Você recebe uma proposta com escopo, prazo e valor.</span></h2>
        <div className="final-actions">
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">Falar no WhatsApp <ArrowUpRight aria-hidden="true" /><NewTabHint /></a>
          <Link className="text-link" href="/contato">Outras formas de contato</Link>
        </div>
      </Reveal>
    </section>
  );
}
