const whatsappUrl =
  "https://wa.me/558188798310?text=" +
  encodeURIComponent("Olá, Rafaella. Quero conversar sobre um imóvel.");

const facts = [
  { label: "Atuação", value: "Recife e litoral" },
  { label: "Registro", value: "CRESCI 20786" },
  { label: "Foco", value: "Alto padrão e praia" },
];

function About() {
  return (
    <section id="quem-sou" className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div className="min-w-0">
          <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1d343d] sm:text-4xl md:text-5xl">
            Quem sou
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed tracking-wide text-neutral-700 sm:text-base">
            Sou a Rafaella Aguiar, corretora de imóveis em Recife. Acompanho quem busca um
            endereço na cidade ou no litoral, do primeiro contato à escolha do imóvel.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed tracking-wide text-neutral-700 sm:text-base">
            O atendimento é direto, com opções de alto padrão e de praia, sempre com clareza
            sobre valor, localização e o que cabe no seu momento.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex bg-neutral-950 px-8 py-3 text-sm text-white transition-colors hover:bg-neutral-700"
          >
            Falar comigo
          </a>
        </div>

        <dl className="grid gap-px bg-neutral-200 sm:grid-cols-3 lg:grid-cols-1">
          {facts.map((fact) => (
            <div key={fact.label} className="bg-[#f6f3ee] px-5 py-6">
              <dt className="text-xs tracking-widest text-neutral-500">{fact.label}</dt>
              <dd className="mt-2 font-serif text-2xl text-[#1d343d] sm:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;
