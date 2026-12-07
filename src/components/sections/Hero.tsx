import { useEffect, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const instagramUrl = "https://www.instagram.com/rafaellaaguiar_corretora/";
const whatsappUrl = "https://wa.me/558188798310";

const emphasis = "imóvel certo";
const headline = "Que tal encontrar o imóvel certo em Recife?";

// function Seal() {
//   return (
//     <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
//       <defs>
//         <path
//           id="seal-ring"
//           d="M200 46a154 154 0 1 1 -0.1 0"
//         />
//       </defs>
//       <circle cx="200" cy="200" r="190" fill="none" stroke="#8ea6b6" strokeWidth="1.4" />
//       <circle cx="200" cy="200" r="164" fill="none" stroke="#8ea6b6" strokeWidth="0.8" />
//       <text
//         fill="#7d97a8"
//         fontSize="15"
//         letterSpacing="3.2"
//         fontFamily="Josefin Sans, sans-serif"
//       >
//         <textPath href="#seal-ring" startOffset="2%">
//           CORRETORA DE IMÓVEIS · RECIFE · LITORAL · CORRETORA · RECIFE ·
//         </textPath>
//       </text>
//       <text
//         x="200"
//         y="186"
//         textAnchor="middle"
//         fill="#7d97a8"
//         fontSize="18"
//         letterSpacing="7"
//         fontFamily="Josefin Sans, sans-serif"
//       >
//         CRECI
//       </text>
//       <text
//         x="200"
//         y="242"
//         textAnchor="middle"
//         fill="#7d97a8"
//         fontSize="58"
//         fontFamily="Cormorant Garamond, serif"
//       >
//         20786
//       </text>
//       <path d="M200 28 l1.5 4.4 4.4 1.5 -4.4 1.5 -1.5 4.4 -1.5 -4.4 -4.4 -1.5 4.4 -1.5 z" fill="#8ea6b6" />
//       <path d="M372 200 l1.5 4.4 4.4 1.5 -4.4 1.5 -1.5 4.4 -1.5 -4.4 -4.4 -1.5 4.4 -1.5 z" fill="#8ea6b6" />
//       <path d="M200 372 l1.5 4.4 4.4 1.5 -4.4 1.5 -1.5 4.4 -1.5 -4.4 -4.4 -1.5 4.4 -1.5 z" fill="#8ea6b6" />
//       <path d="M28 200 l1.5 4.4 4.4 1.5 -4.4 1.5 -1.5 4.4 -1.5 -4.4 -4.4 -1.5 4.4 -1.5 z" fill="#8ea6b6" />
//     </svg>
//   );
// }

function Hero() {
  const [step, setStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || step >= emphasis.length) return;

    const id = window.setTimeout(() => setStep((current) => current + 1), 70);
    return () => window.clearTimeout(id);
  }, [reducedMotion, step]);

  const typed = reducedMotion ? emphasis : emphasis.slice(0, step);
  const done = reducedMotion || step >= emphasis.length;

    return (
    <section
      id="inicio"
      className="flex min-h-105 items-center bg-[#e7e0d4] bg-[linear-gradient(90deg,#e7e0d4_0%,#e7e0d4_48%,rgb(231_224_212/0)_80%),url('/heroComMulher.png')] bg-cover bg-position-[72%_center] bg-no-repeat sm:min-h-115 sm:bg-[linear-gradient(90deg,#e7e0d4_0%,#e7e0d4_34%,rgb(231_224_212/0)_62%),url('/heroComMulher.png')] sm:bg-center lg:aspect-1862/740 lg:min-h-115"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-10 lg:px-12">
        <div className="flex w-full max-w-66 flex-col items-start text-left min-[420px]:max-w-xs sm:max-w-md lg:max-w-xl">
                    <h1
                      aria-label={headline}
                      className="font-serif text-[1.65rem] leading-[1.08] font-medium text-[#1d343d] min-[420px]:text-[1.9rem] sm:text-[2.15rem] md:text-[2.65rem] lg:text-[3.2rem] xl:text-[3.75rem]"
                    >
                        <span className="block md:whitespace-nowrap">Que tal encontrar o</span>
                        <span className="relative block italic font-bold md:whitespace-nowrap">
                          <span className="invisible" aria-hidden="true">
                            {emphasis}
                          </span>
                          <span className="absolute inset-0">
                            {typed}
                            {!done && <span className="hero-caret" />}
                          </span>
                        </span>
                        <span className="block md:whitespace-nowrap">em Recife?</span>
                    </h1>

                    <div className="mt-6 flex items-center gap-4">
                        <a
                            href={instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram da Rafaella Aguiar"
                            className="grid size-14 place-items-center rounded-full bg-neutral-950 text-white transition-colors hover:bg-neutral-700"
                        >
                            <FaInstagram className="size-6" aria-hidden="true" />
                        </a>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="WhatsApp da Rafaella Aguiar"
                            className="grid size-14 place-items-center rounded-full bg-neutral-950 text-white transition-colors hover:bg-neutral-700"
                        >
                            <FaWhatsapp className="size-6" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                {/* <div className="mx-auto w-full max-w-[250px] sm:max-w-[340px] lg:max-w-[460px]">
                    <Seal />
                </div> */}
            </div>
        </section>
    );
}

export default Hero;
