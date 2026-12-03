import Image from "next/image";
import logoImage from "@/public/brand/nexdrop-logo.png";

type LogoProps = {
  className?: string;
};

// A logo é sempre este PNG. A altura vem do CSS e a largura acompanha (width: auto), então ela nunca estica.
// width/height aqui só informam a proporção e o maior tamanho exibido (rodapé), para o Next gerar arquivos leves.
export function Logo({ className }: LogoProps) {
  return (
    <Image
      src={logoImage}
      alt="NexDrop"
      width={254}
      height={32}
      className={className ? `site-logo ${className}` : "site-logo"}
    />
  );
}
