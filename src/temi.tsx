"use client";

import { Monitor, Moon, MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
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
  const { theme, setTheme } = useTheme();
  const montato = useSyncExternalStore(nessuno, () => true, () => false);
  return { attuale: (montato && VOCI_TEMA.find((v) => v.id === theme)) || VOCI_TEMA[3], setTheme };
}
