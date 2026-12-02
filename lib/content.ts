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

export const faqs = [
  {
    question: "Quanto custa criar um site?",
    answer:
      "O investimento depende do escopo, quantidade de páginas, conteúdo e integrações necessárias. Depois de entender o seu negócio, a NexDrop apresenta uma proposta adequada ao projeto, sem publicar um preço genérico que não represente a sua necessidade.",
  },
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer:
      "O prazo é definido após o diagnóstico e varia conforme o tamanho do projeto e a agilidade nas aprovações. O cronograma é combinado antes do início, com etapas claras de estratégia, design, desenvolvimento e publicação.",
  },
  {
    question: "Preciso já ter domínio e hospedagem?",
    answer:
      "Não. Se você ainda não tiver domínio ou hospedagem, orientamos a escolha e a configuração. As contas e os acessos podem permanecer em nome do seu negócio.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. Cada projeto é pensado para telas pequenas desde o início, com navegação, leitura e botões adequados para uso no celular.",
  },
  {
    question: "O site pode aparecer no Google?",
    answer:
      "O site é entregue com estrutura técnica preparada para indexação, conteúdo semântico, metadata e sitemap. A posição nos resultados depende de fatores externos e de uma estratégia contínua; não prometemos colocação garantida.",
  },
  {
    question: "Vocês integram o site ao WhatsApp?",
    answer:
      "Sim. O WhatsApp pode ser incluído nos pontos mais importantes da jornada, com mensagem inicial preparada para facilitar o primeiro contato.",
  },
  {
    question: "Posso solicitar alterações depois?",
    answer:
      "Sim. O formato de manutenção e futuras melhorias é combinado de acordo com o projeto. Também avaliamos a necessidade de uma área de edição de conteúdo.",
  },
  {
    question: "A NexDrop cria sites para quais tipos de negócio?",
    answer:
      "Atendemos profissionais e negócios de serviço, como advogados, dentistas, clínicas, personal trainers, contadores, arquitetos, consultores e empresas locais. A estrutura é criada para cada negócio — não revendemos um template pronto.",
  },
] as const;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
