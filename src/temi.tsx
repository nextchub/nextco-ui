"use client";

import { Monitor, Moon, MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import type { SceltaTema } from "./tema";

export const VOCI_TEMA = [
  { id: "light", nome: "Chiaro", Icona: Sun },
  { id: "dark", nome: "Scuro", Icona: Moon },
  { id: "grigio", nome: "Grigio", Icona: MoonStar },
  { id: "system", nome: "Automatico", Icona: Monitor }, // segue il dispositivo
] satisfies { id: SceltaTema; nome: string; Icona: typeof Sun }[];
const nessuno = () => () => {};

// La scelta salvata si conosce solo nel browser: prima del montaggio vale Automatico,
// così server e browser disegnano la stessa cosa.
export function useTema() {
  const { theme, setTheme, resolvedTheme, systemTheme } = useTheme();
  const montato = useSyncExternalStore(nessuno, () => true, () => false);
  return { attuale: (montato && VOCI_TEMA.find((v) => v.id === theme)) || VOCI_TEMA[3], cambia };

  // evento = il clic (o il tasto) che ha scelto il tema: da lì si allarga il nuovo
  function cambia(id: SceltaTema, evento: Event) {
    const stessoAspetto = (id === "system" ? systemTheme : id) === resolvedTheme;
    const menoMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (stessoAspetto || menoMovimento || !document.startViewTransition) return setTheme(id);
    apriACerchio(() => setTheme(id), evento);
  }
}

let ultima: ViewTransition | undefined;

// Il browser fotografa la pagina col tema vecchio e ci allarga sopra, a cerchio, quella col nuovo.
// data-cambio-tema spegne la dissolvenza predefinita (vedi tema.css).
function apriACerchio(aggiorna: () => void, evento: Event) {
  const { x, y } = puntoDi(evento);
  const raggio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const radice = document.documentElement;
  radice.dataset.cambioTema = "";
  const transizione = (ultima = document.startViewTransition(() => flushSync(aggiorna)));
  transizione.ready.then(
    () => radice.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${raggio}px at ${x}px ${y}px)`] },
      { duration: 450, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    ),
    () => {}, // saltata (pagina nascosta o un altro cambio subito dopo): il tema cambia lo stesso
  );
  transizione.finished.finally(() => {
    if (ultima === transizione) delete radice.dataset.cambioTema;
  });
}

// Con la tastiera non c'è un punto del clic (detail = 0): vale il centro della voce scelta
function puntoDi(evento: Event) {
  if (evento instanceof MouseEvent && evento.detail > 0) return { x: evento.clientX, y: evento.clientY };
  const { left, top, width, height } = (evento.target as Element).getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
}
