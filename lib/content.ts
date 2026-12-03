import type { StaticImageData } from "next/image";

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  status: string;
  summary: string;
  overview: string;
  objective: string;
  direction: string;
  tags: string[];
  image: StaticImageData;
  imageAlt: string;
  externalUrl: string;
  trimArtboard?: boolean;
  wideArtwork?: boolean;
};

export const projects: Project[] = [];

// Segmentos atendidos: usados no hero e no bloco "Para quem criamos".
export const segments = [
  "Arquitetura e interiores",
  "Energia solar",
  "Móveis planejados",
  "Construção de piscinas",
  "Manutenção industrial",
];

export const faqs = [
  {
    question: "Quanto custa criar um site?",
    answer:
      "O valor depende do número de páginas, do conteúdo e das integrações. Depois de uma conversa rápida pelo WhatsApp, você recebe uma proposta com escopo, prazo e valor.",
  },
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer:
      "De 1 a 3 dias, contados a partir do momento em que textos, fotos e informações estão reunidos. Se o site precisar de mais páginas ou integrações, o prazo é combinado antes de começar.",
  },
  {
    question: "Preciso já ter domínio e hospedagem?",
    answer:
      "Não. Se ainda não tiver, ajudamos a escolher e configurar. O domínio e a hospedagem podem ficar registrados em nome do seu negócio.",
  },
  {
    question: "Preciso ter textos e fotos prontos?",
    answer:
      "Ajuda, mas não é obrigatório. Na primeira conversa dizemos o que é preciso reunir para o site ficar completo.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. O layout é montado primeiro para telas pequenas e revisado no celular, no tablet e no computador antes da publicação.",
  },
  {
    question: "O site pode aparecer no Google?",
    answer:
      "O site é entregue com títulos, descrições, sitemap e marcação técnica para o Google conseguir ler as páginas. A posição nos resultados depende da concorrência e de trabalho contínuo, por isso não prometemos colocação.",
  },
  {
    question: "Vocês integram o site ao WhatsApp?",
    answer:
      "Sim. O botão abre uma conversa com mensagem inicial pronta e aparece nos principais pontos da página. No celular, ele também fica fixo na parte de baixo da tela.",
  },
  {
    question: "Posso pedir alterações depois?",
    answer:
      "Sim. Mudanças depois da publicação são combinadas caso a caso, de acordo com o tamanho do ajuste.",
  },
  {
    question: "A NexDrop cria sites para quais tipos de negócio?",
    answer:
      "Profissionais e negócios de serviço que dependem da confiança do cliente para fechar um atendimento. Os segmentos mais comuns estão na seção “Para quem criamos”.",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
