import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import PropertyDetails, { type Property } from "../PropertyDetails";

const photos = [
  "/imoveis/alto-1.jpg",
  "/imoveis/alto-2.jpg",
  "/imoveis/alto-3.jpg",
  "/imoveis/alto-4.jpg",
  "/imoveis/alto-5.jpg",
];

function gallery(cover: string) {
  return [cover, ...photos.filter((photo) => photo !== cover)];
}

const properties: Property[] = [
  {
    name: "Yara Boa Viagem",
    price: "A partir de R$ 2.450.000",
    location: "Beira-mar | Boa Viagem",
    image: "/imoveis/alto-1.jpg",
    images: gallery("/imoveis/alto-1.jpg"),
    area: "142 m²",
    rooms: "3 suítes",
    parking: "2 vagas",
  },
  {
    name: "Maison Pina",
    price: "R$ 3.180.000",
    location: "Frente mar | Pina",
    image: "/imoveis/alto-2.jpg",
    images: gallery("/imoveis/alto-2.jpg"),
    area: "186 m²",
    rooms: "4 suítes",
    parking: "3 vagas",
  },
  {
    name: "Parque Casa Forte",
    price: "A partir de R$ 1.890.000",
    location: "Casa Forte",
    image: "/imoveis/alto-3.jpg",
    images: gallery("/imoveis/alto-3.jpg"),
    area: "210 m²",
    rooms: "4 quartos",
    parking: "3 vagas",
  },
  {
    name: "Torre Setúbal",
    price: "R$ 2.760.000",
    location: "Setúbal",
    image: "/imoveis/alto-4.jpg",
    images: gallery("/imoveis/alto-4.jpg"),
    area: "128 m²",
    rooms: "3 suítes",
    parking: "2 vagas",
  },
  {
    name: "Residence Graças",
    price: "A partir de R$ 2.150.000",
    location: "Graças",
    image: "/imoveis/alto-5.jpg",
    images: gallery("/imoveis/alto-5.jpg"),
    area: "118 m²",
    rooms: "3 quartos",
    parking: "2 vagas",
  },
];

function AltoPadrao() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selected, setSelected] = useState<Property | null>(null);

  function updateButtons() {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 48);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }

  useEffect(() => {
    updateButtons();
    const el = scrollerRef.current;
    if (!el) return;

    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, []);

  function scrollByCard(direction: 1 | -1) {
    const el = scrollerRef.current;
    const card = el?.querySelector("article");
    if (!el || !card) return;

    const gap = Number.parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: direction * (card.clientWidth + gap), behavior: "smooth" });
  }

  return (
    <section id="alto-padrao" className="overflow-hidden bg-white py-16">
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6">
        <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1d343d] sm:text-4xl md:text-5xl">
          Alto padrão
        </h2>
      </div>

      <div className="relative">
        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden"
        >
          {properties.map((property) => (
            <article
              key={property.name}
              className="w-[86%] min-w-0 shrink-0 snap-start sm:w-[58%] lg:w-[38%]"
            >
              <img
                src={property.image}
                alt={property.name}
                className="aspect-3/2 w-full object-cover"
              />
              <h3 className="mt-4 px-2 text-center text-lg font-medium wrap-break-word text-neutral-900">{property.name}</h3>
              <p className="mt-1 px-2 text-center text-sm wrap-break-word text-neutral-600">
                {property.price} | {property.location}
              </p>
              <button
                type="button"
                onClick={() => setSelected(property)}
                className="mx-auto mt-4 block w-fit cursor-pointer bg-neutral-950 px-10 py-2.5 text-sm text-white transition-colors hover:bg-neutral-700"
              >
                Saiba Mais
              </button>
            </article>
          ))}
        </div>

        {canScrollPrev && (
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Imóveis anteriores"
            className="absolute top-[28%] left-3 grid size-10 place-items-center rounded-full bg-white/90 text-neutral-900 shadow-md transition-colors hover:bg-white cursor-pointer"
          >
            <FaChevronLeft className="size-4" aria-hidden="true" />
          </button>
        )}

        {canScrollNext && (
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Próximos imóveis"
            className="absolute top-[28%] right-3 grid size-10 place-items-center rounded-full bg-white/90 text-neutral-900 shadow-md transition-colors hover:bg-white cursor-pointer" 
          >
            <FaChevronRight className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>
      {selected && <PropertyDetails property={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

export default AltoPadrao;
