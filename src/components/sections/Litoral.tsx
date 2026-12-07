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
    name: "Reserva Muro Alto",
    price: "A partir de R$ 1.650.000",
    location: "Beira-mar | Muro Alto",
    image: "/imoveis/alto-5.jpg",
    images: gallery("/imoveis/alto-5.jpg"),
    area: "96 m²",
    rooms: "2 suítes",
    parking: "1 vaga",
  },
  {
    name: "Casa Paiva",
    price: "R$ 2.890.000",
    location: "Frente mar | Paiva",
    image: "/imoveis/alto-4.jpg",
    images: gallery("/imoveis/alto-4.jpg"),
    area: "240 m²",
    rooms: "4 suítes",
    parking: "3 vagas",
  },
  {
    name: "Vila Porto",
    price: "A partir de R$ 980.000",
    location: "Porto de Galinhas",
    image: "/imoveis/alto-3.jpg",
    images: gallery("/imoveis/alto-3.jpg"),
    area: "78 m²",
    rooms: "2 quartos",
    parking: "1 vaga",
  },
  {
    name: "Maracaípe Residence",
    price: "R$ 1.420.000",
    location: "Maracaípe",
    image: "/imoveis/alto-2.jpg",
    images: gallery("/imoveis/alto-2.jpg"),
    area: "110 m²",
    rooms: "3 suítes",
    parking: "2 vagas",
  },
  {
    name: "Carneiros Beach",
    price: "A partir de R$ 2.350.000",
    location: "Praia dos Carneiros",
    image: "/imoveis/alto-1.jpg",
    images: gallery("/imoveis/alto-1.jpg"),
    area: "165 m²",
    rooms: "3 suítes",
    parking: "2 vagas",
  },
];

function Litoral() {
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
    <section id="litoral" className="overflow-hidden bg-white py-16">
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6">
        <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1d343d] sm:text-4xl md:text-5xl">
          Litoral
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

export default Litoral;
