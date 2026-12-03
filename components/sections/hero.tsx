import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { NewTabHint } from "@/components/new-tab-hint";
import { segments } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";

const deliverables = ["Layout pensado para o celular", "Botão de WhatsApp com mensagem pronta", "Estrutura técnica para indexação no Google"];

// "Para arquitetura e interiores, energia solar, ... e manutenção industrial."
const segmentsLine = `Para ${new Intl.ListFormat("pt-BR", { type: "conjunction" }).format(segments.map((segment) => segment.toLowerCase()))}.`;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Criação de sites</p>
        <h1 id="hero-title">Sites profissionais para negócios de serviço.</h1>
        <p className="hero-segments-line">{segmentsLine}</p>
        <p className="hero-description">
          Cada site é desenhado para o seu negócio, funciona bem no celular e leva o cliente direto para o seu WhatsApp.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
            Falar no WhatsApp <ArrowUpRight aria-hidden="true" /><NewTabHint />
          </a>
          <Link className="button button-secondary" href="/#processo">
            Como funciona <ArrowDown aria-hidden="true" />
          </Link>
        </div>
        <p className="hero-note">
          Abre uma conversa com mensagem pronta. Você recebe escopo, prazo e valor antes de qualquer trabalho.
        </p>
        <ul className="hero-proof" aria-label="O que todo site inclui">
          {deliverables.map((item) => (
            <li key={item}>
              <Check aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <aside className="hero-segments" aria-labelledby="hero-segments-title">
        <p className="card-label" id="hero-segments-title">Segmentos atendidos</p>
        <ul>
          {segments.map((segment) => (
            <li key={segment}>{segment}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}
