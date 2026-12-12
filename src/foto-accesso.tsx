"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

const OGNI_MS = 7_000;

// Foto del login (le dà il progetto): una a caso a ogni apertura, poi cambia ogni 7 secondi con una dissolvenza; le frecce in basso
// sfogliano a mano (e il conto dei 7 secondi riparte). Sotto resta sempre una foto piena ("base") finché la nuova
// non ha finito di comparire: così anche cliccando veloce non si vede mai lo sfondo. Restano montate le foto già caricate
// (e quelle vicine, in anticipo, invisibili).
type Stato = { ora: number; base: number; caricate: number[] } | null;

const vicine = (i: number, quante: number) => [i, (i + 1) % quante, (i - 1 + quante) % quante];
const unisci = (a: number[], b: number[]) => [...new Set([...a, ...b])].sort((x, y) => x - y);

export function FotoAccesso({ foto }: { foto: StaticImageData[] }) {
  const quante = foto.length;
  const [stato, setStato] = useState<Stato>(null);
  const vai = (passo: number) =>
    setStato((s) => {
      if (!s) return s;
      const ora = (s.ora + passo + quante) % quante;
      return { ...s, ora, caricate: unisci(s.caricate, vicine(ora, quante)) };
    });

  // la scelta a caso si fa solo nel browser (sul server la pagina è sempre la stessa) e solo da lg (1024 px) in su,
  // dove il riquadro si vede: così sul telefono le foto non si scaricano
  useEffect(() => {
    const largo = window.matchMedia("(min-width: 64rem)");
    const avvia = () => {
      if (!largo.matches) return;
      const ora = Math.floor(Math.random() * quante);
      setStato((s) => s ?? { ora, base: ora, caricate: unisci([], vicine(ora, quante)) });
    };
    const avvio = setTimeout(avvia, 0);
    largo.addEventListener("change", avvia);
    return () => {
      clearTimeout(avvio);
      largo.removeEventListener("change", avvia);
    };
  }, [quante]);

  // a ogni cambio (da solo o con le frecce) riparte il conto dei 7 secondi
  const ora = stato?.ora;
  useEffect(() => {
    if (ora === undefined || quante < 2) return;
    const giro = setTimeout(() => vai(1), OGNI_MS);
    return () => clearTimeout(giro);
  }, [ora, quante]); // eslint-disable-line react-hooks/exhaustive-deps -- vai dipende solo da quante

  if (!stato) return null;
  return (
    <>
      {stato.caricate.map((i) => (
        <Image
          key={i}
          src={foto[i]}
          alt=""
          fill
          sizes="50vw"
          quality={90}
          // finita la dissolvenza, la nuova foto diventa la base
          onTransitionEnd={i === stato.ora ? () => setStato((s) => (s && s.ora === i ? { ...s, base: i } : s)) : undefined}
          className={`object-cover animate-in fade-in ${
            i === stato.ora
              ? "z-10 opacity-100 transition-opacity duration-1000 motion-reduce:transition-none"
              : i === stato.base
                ? "opacity-100"
                : "opacity-0"
          }`}
        />
      ))}
      {quante > 1 && <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-3">
        <button type="button" aria-label="Foto precedente" onClick={() => vai(-1)} className={FRECCIA}>
          <ChevronLeft className="size-6" strokeWidth={1.5} />
        </button>
        <button type="button" aria-label="Foto successiva" onClick={() => vai(1)} className={FRECCIA}>
          <ChevronRight className="size-6" strokeWidth={1.5} />
        </button>
      </div>}
    </>
  );
}

const FRECCIA =
  "rounded-sm p-1 text-white/70 drop-shadow-[0_1px_2px_rgb(0_0_0/0.5)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/60";
