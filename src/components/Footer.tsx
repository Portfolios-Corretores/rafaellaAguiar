import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#quem-sou", label: "Quem sou" },
  { href: "#medio-padrao", label: "Médio padrão" },
  { href: "#alto-padrao", label: "Alto padrão" },
  { href: "#litoral", label: "Litoral" },
  { href: "#contato", label: "Contato" },
];

const whatsappUrl = "https://wa.me/558188798310";
const instagramUrl = "https://www.instagram.com/rafaellaaguiar_corretora/";

function Footer() {
  return (
    <footer className="bg-[#1d343d] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div className="min-w-0">
          <p className="font-serif text-3xl font-medium tracking-[-0.02em] sm:text-4xl">Rafaella Aguiar</p>
          <p className="mt-2 text-sm tracking-widest text-white/70">CRESCI: 20786</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">
            Corretora de imóveis em Recife e no litoral de Pernambuco.
          </p>
        </div>

        <nav aria-label="Rodapé" className="flex flex-col gap-3">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="w-fit text-sm tracking-widest text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex min-w-0 flex-col gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 text-sm tracking-wide text-white/80 transition-colors hover:text-white"
          >
            <FaWhatsapp className="size-5" aria-hidden="true" />
            +55 81 8879-8310
          </a>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit max-w-full items-center gap-3 text-sm tracking-wide wrap-break-word text-white/80 transition-colors hover:text-white"
          >
            <FaInstagram className="size-5 shrink-0" aria-hidden="true" />
            @rafaellaaguiar_corretora
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-6 py-5 text-xs tracking-wide text-white/55">
          © 2026 Rafaella Aguiar. Recife — PE.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
