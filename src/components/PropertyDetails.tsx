import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes } from "react-icons/fa";

const whatsappBase = "https://wa.me/558188798310";

export type Property = {
  name: string;
  price: string;
  location: string;
  image: string;
  images: string[];
  area: string;
  rooms: string;
  parking: string;
};

function whatsappLink(name: string) {
  const text = `Olá, Rafaella. Quero saber mais sobre o ${name}.`;
  return `${whatsappBase}?text=${encodeURIComponent(text)}`;
}

function minimumIncome(price: string) {
  const value = Number(price.replace(/\D/g, ""));
  if (!Number.isFinite(value) || value <= 0) return "Sob consulta";

  return (value / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function FloorPlan({
  title,
  rooms,
}: {
  title: string;
  rooms: { x: number; y: number; w: number; h: number; label: string }[];
}) {
  return (
    <figure className="border border-neutral-200 bg-[#f6f3ee] p-3 sm:p-4">
      <svg viewBox="0 0 360 240" className="h-auto w-full" role="img" aria-label={title}>
        <rect x="6" y="6" width="348" height="228" fill="#fff" stroke="#1d343d" strokeWidth="2.5" />
        {rooms.map((room) => (
          <g key={room.label}>
            <rect
              x={room.x}
              y={room.y}
              width={room.w}
              height={room.h}
              fill="none"
              stroke="#1d343d"
              strokeWidth="1.4"
            />
            <text
              x={room.x + room.w / 2}
              y={room.y + room.h / 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#1d343d"
              fontSize="13"
              fontFamily="Josefin Sans, sans-serif"
            >
              {room.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 text-center text-sm tracking-wide text-neutral-700">{title}</figcaption>
    </figure>
  );
}

const planTipo = [
  { x: 6, y: 6, w: 210, h: 130, label: "Estar" },
  { x: 216, y: 6, w: 138, h: 78, label: "Cozinha" },
  { x: 216, y: 84, w: 138, h: 52, label: "Serviço" },
  { x: 6, y: 136, w: 118, h: 98, label: "Suíte" },
  { x: 124, y: 136, w: 110, h: 98, label: "Quarto" },
  { x: 234, y: 136, w: 120, h: 98, label: "Quarto" },
];

const planCobertura = [
  { x: 6, y: 6, w: 230, h: 150, label: "Estar integrado" },
  { x: 236, y: 6, w: 118, h: 90, label: "Gourmet" },
  { x: 236, y: 96, w: 118, h: 60, label: "Suíte" },
  { x: 6, y: 156, w: 150, h: 78, label: "Terraço" },
  { x: 156, y: 156, w: 198, h: 78, label: "Piscina" },
];

function PropertyDetails({ property, onClose }: { property: Property; onClose: () => void }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-70 flex items-end justify-center bg-black/60 sm:items-center sm:p-6">
      <button type="button" aria-label="Fechar detalhes" className="absolute inset-0 cursor-pointer" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="imovel-titulo"
        className="relative flex max-h-dvh w-full flex-col overflow-y-auto bg-white sm:max-h-[92dvh] sm:max-w-4xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-neutral-200 bg-white px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h3 id="imovel-titulo" className="font-serif text-3xl font-medium text-[#1d343d] sm:text-4xl">
              {property.name}
            </h3>
            <p className="mt-1 text-sm tracking-wide text-neutral-600">{property.location}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="grid size-10 shrink-0 cursor-pointer place-items-center text-neutral-900"
          >
            <FaTimes className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-4 py-5 sm:px-6">
          <img
            src={property.images[active]}
            alt={`${property.name}, foto ${active + 1}`}
            className="aspect-3/2 w-full object-cover"
          />
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
            {property.images.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Foto ${index + 1} de ${property.name}`}
                className={`cursor-pointer border-2 ${index === active ? "border-[#1d343d]" : "border-transparent"}`}
              >
                <img src={src} alt="" className="aspect-3/2 w-full object-cover" />
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <p>
              <span className="block text-xs tracking-widest text-neutral-500">Valor</span>
              <span className="mt-1 block text-lg text-neutral-900">{property.price}</span>
            </p>
            <p>
              <span className="block text-xs tracking-widest text-neutral-500">Renda mínima</span>
              <span className="mt-1 block text-lg text-neutral-900">{minimumIncome(property.price)}</span>
            </p>
            <p>
              <span className="block text-xs tracking-widest text-neutral-500">Localização</span>
              <span className="mt-1 block text-lg text-neutral-900">{property.location}</span>
            </p>
            <p>
              <span className="block text-xs tracking-widest text-neutral-500">Área</span>
              <span className="mt-1 block text-lg text-neutral-900">{property.area}</span>
            </p>
          </div>
          <p className="mt-3 text-sm text-neutral-600">
            {property.rooms} · {property.parking}
          </p>

          <h4 className="mt-8 font-serif text-2xl text-[#1d343d]">Plantas</h4>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <FloorPlan title={`Planta tipo · ${property.area}`} rooms={planTipo} />
            <FloorPlan title="Planta da cobertura" rooms={planCobertura} />
          </div>

          <a
            href={whatsappLink(property.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex bg-neutral-950 px-8 py-3 text-sm text-white transition-colors hover:bg-neutral-700"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default PropertyDetails;
