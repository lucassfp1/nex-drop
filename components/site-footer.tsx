import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logo";
import { SocialLinks } from "@/components/social-links";
import { NewTabHint } from "@/components/new-tab-hint";
import { projects } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link href="/" className="logo-link" aria-label="NexDrop — página inicial">
          <Logo className="site-logo-footer" />
        </Link>
        <p>Sites profissionais para negócios de serviço, com contato direto pelo WhatsApp.</p>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          WhatsApp <ArrowUpRight aria-hidden="true" /><NewTabHint />
        </a>
      </div>
      <SocialLinks className="footer-social-links" />
      <div className="footer-bottom">
        <nav aria-label="Links do rodapé">
          {projects.length > 0 && <Link href="/projetos">Projetos</Link>}
          <Link href="/servicos">Serviços</Link>
          <Link href="/contato">Contato</Link>
          <Link href="/politica-de-privacidade">Privacidade</Link>
        </nav>
        <p>© {new Date().getFullYear()} NexDrop. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
