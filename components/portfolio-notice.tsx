import { ArrowUpRight } from "lucide-react";
import { NewTabHint } from "@/components/new-tab-hint";
import { whatsappUrl } from "@/lib/site";

type PortfolioNoticeProps = {
  titleId?: string;
};

export function PortfolioNotice({ titleId }: PortfolioNoticeProps) {
  return (
    <div className="portfolio-notice">
      <h2 id={titleId}>Portfólio em preparação</h2>
      <p>
        As primeiras demonstrações estão sendo finalizadas e serão publicadas aqui em breve. Enquanto isso, conte sobre o
        seu negócio pelo WhatsApp.
      </p>
      <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
        Falar no WhatsApp <ArrowUpRight aria-hidden="true" /><NewTabHint />
      </a>
    </div>
  );
}
