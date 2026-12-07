import { type FormEvent, useState } from "react";

const whatsappBase = "https://wa.me/558188798310";

function Cta() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const text = [
      "Olá, Rafaella.",
      `Nome: ${name.trim()}`,
      `Telefone: ${phone.trim()}`,
      `Localização: ${location.trim()}`,
    ].join("\n");

    window.open(`${whatsappBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contato" className="bg-[#DEC5AF] py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1d343d] sm:text-4xl md:text-5xl">
            Vamos encontrar o imóvel certo?
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed tracking-wide text-neutral-700">
            Conte seu nome, telefone e a região que você procura. A Rafaella recebe a mensagem no WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid min-w-0 gap-4">
          <label htmlFor="contato-nome" className="grid gap-2 text-sm tracking-wide text-[#1d343d]">
            <span>Nome</span>
            <input
              id="contato-nome"
              name="nome"
              type="text"
              required
              autoComplete="name"
              placeholder="Nome"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-950"
            />
          </label>

          <label htmlFor="contato-telefone" className="grid gap-2 text-sm tracking-wide text-[#1d343d]">
            <span>Telefone</span>
            <input
              id="contato-telefone"
              name="telefone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              placeholder="Telefone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-950"
            />
          </label>

          <label htmlFor="contato-localizacao" className="grid gap-2 text-sm tracking-wide text-[#1d343d]">
            <span>Localização</span>
            <input
              id="contato-localizacao"
              name="localizacao"
              type="text"
              required
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Boa Viagem, Porto de Galinhas..."
              className="border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-neutral-950"
            />
          </label>

          <button
            type="submit"
            className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-neutral-950 px-8 py-3 text-sm text-white transition-colors hover:bg-neutral-700 sm:w-fit"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}

export default Cta;
