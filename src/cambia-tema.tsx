"use client";

import { Monitor, Moon, MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { prossimoTema } from "./tema";
import { Button } from "./ui/button";

const NOMI: Record<string, string> = { light: "Chiaro", dark: "Scuro", grigio: "Grigio", system: "Automatico" };
const ICONE = { light: Sun, dark: Moon, grigio: MoonStar, system: Monitor };
const nessuno = () => () => {};

// La scelta salvata si conosce solo nel browser: prima del montaggio si mostra l'icona di Automatico,
// così server e browser disegnano la stessa cosa.
export function CambiaTema() {
  const { theme, setTheme } = useTheme();
  const montato = useSyncExternalStore(nessuno, () => true, () => false);
  const attuale = montato && theme && theme in ICONE ? (theme as keyof typeof ICONE) : "system";
  const Icona = ICONE[attuale];
  const etichetta = `Tema: ${NOMI[attuale]}. Cambia`;
  return (
    <Button variant="outline" size="icon-sm" aria-label={etichetta} title={etichetta} onClick={() => setTheme(prossimoTema(theme))}>
      <Icona />
    </Button>
  );
}
