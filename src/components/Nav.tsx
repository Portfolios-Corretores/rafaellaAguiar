import { useEffect, useState } from "react";
import { FaBars, FaInstagram, FaTimes, FaWhatsapp } from "react-icons/fa";

const links = [
  { href: "#inicio", label: "Início" },
  { href: "#quem-sou", label: "Quem sou" },
  { href: "#medio-padrao", label: "Médio padrão" },
  { href: "#alto-padrao", label: "Alto padrão" },
  { href: "#litoral", label: "Litoral" },
];

const whatsappUrl = "https://wa.me/558188798310";
const instagramUrl = "https://www.instagram.com/rafaellaaguiar_corretora/";

function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const close = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:py-5">
        <div className="min-w-0 leading-tight">
          <p className="text-xl font-medium tracking-wide text-neutral-900 sm:text-2xl">Rafaella Aguiar</p>
          <p className="text-sm text-neutral-700">CRESCI: 20786</p>
        </div>

        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center text-neutral-900 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
          {open ? <FaTimes className="size-5" aria-hidden="true" /> : <FaBars className="size-5" aria-hidden="true" />}
        </button>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] flex-col gap-1 overflow-y-auto border-b border-neutral-200 bg-white px-4 py-3 lg:static lg:flex lg:max-h-none lg:flex-row lg:flex-wrap lg:items-center lg:justify-end lg:gap-x-6 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-2 py-3 text-base tracking-widest text-neutral-800 transition-colors hover:text-neutral-500 lg:px-0 lg:py-0 lg:text-[0.9rem]"
            >
              {link.label}
            </a>
          ))}

          <div className="flex items-center gap-5 px-2 py-3 lg:gap-6 lg:px-0 lg:py-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-neutral-800 transition-colors hover:text-neutral-500"
            >
              <FaWhatsapp className="size-5" aria-hidden="true" />
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-neutral-800 transition-colors hover:text-neutral-500"
            >
              <FaInstagram className="size-5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Nav;
