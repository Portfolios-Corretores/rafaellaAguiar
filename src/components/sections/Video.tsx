import { useEffect, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";

const duration = 48;

function formatTime(seconds: number) {
  const whole = Math.min(duration, Math.max(0, Math.floor(seconds)));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

function Video() {
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!playing) return;

    const id = window.setInterval(() => {
      setElapsed((current) => current + 0.25);
    }, 250);

    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => {
    if (elapsed < duration) return;
    setPlaying(false);
    setElapsed(0);
  }, [elapsed]);

  const progress = (elapsed / duration) * 100;

  function seek(clientX: number, target: HTMLButtonElement) {
    const rect = target.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    setElapsed(ratio * duration);
  }

  return (
    <section id="video" className="bg-[#f4f1ea] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#1d343d] sm:text-4xl md:text-5xl">
          Em vídeo
        </h2>
        <p className="mt-3 max-w-xl text-sm tracking-wide text-neutral-600">
          Um passeio pela orla e pelos imóveis de Recife.
        </p>

        <div className="relative mt-8 aspect-video overflow-hidden bg-neutral-950">
          <img
            src="/imoveis/alto-1.jpg"
            alt=""
            className="absolute inset-0 size-full object-cover"
            style={{ transform: `scale(${1 + (elapsed / duration) * 0.08})` }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/20" />

          <button
            type="button"
            onClick={() => setPlaying((current) => !current)}
            aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
            className="group absolute inset-0 grid place-items-center cursor-pointer"
          >
            <span
              className={`grid size-16 place-items-center rounded-full bg-white/95 text-neutral-950 shadow-lg transition-opacity sm:size-20 ${
                playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
              }`}
            >
              {playing ? (
                <FaPause className="size-5 sm:size-6" aria-hidden="true" />
              ) : (
                <FaPlay className="ml-1 size-5 sm:size-6" aria-hidden="true" />
              )}
            </span>
          </button>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-4 text-white sm:px-6 sm:pb-5">
            <p className="font-serif text-lg wrap-break-word sm:text-2xl">Boa Viagem ao entardecer</p>
            <div className="mt-3 flex items-center gap-3 text-xs tracking-wide">
              <span className="tabular-nums">{formatTime(elapsed)}</span>
              <button
                type="button"
                aria-label="Posição do vídeo"
                onClick={(event) => {
                  event.stopPropagation();
                  seek(event.clientX, event.currentTarget);
                }}
                className="pointer-events-auto relative h-1 flex-1 cursor-pointer bg-white/35"
              >
                <span className="absolute inset-y-0 left-0 bg-white" style={{ width: `${progress}%` }} />
              </button>
              <span className="tabular-nums">{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Video;
