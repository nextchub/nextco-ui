"use client";

import { Menu } from "@base-ui/react/menu";
import { Check, Monitor, Moon, MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import type { SceltaTema } from "./tema";
import { Button } from "./ui/button";
import { FINESTRA, VOCE } from "./ui/menu";

const VOCI = [
  { id: "light", nome: "Chiaro", Icona: Sun },
  { id: "dark", nome: "Scuro", Icona: Moon },
  { id: "grigio", nome: "Grigio", Icona: MoonStar },
  { id: "system", nome: "Automatico", Icona: Monitor }, // segue il dispositivo
] satisfies { id: SceltaTema; nome: string; Icona: typeof Sun }[];
const nessuno = () => () => {};

// Bottone del tema: apre una finestrella con tutti i temi (scelta dell'utente).
// La scelta salvata si conosce solo nel browser: prima del montaggio si mostra l'icona di Automatico,
// così server e browser disegnano la stessa cosa.
export function CambiaTema() {
  const { theme, setTheme } = useTheme();
  const montato = useSyncExternalStore(nessuno, () => true, () => false);
  const attuale = (montato && VOCI.find((v) => v.id === theme)) || VOCI[3];
  const etichetta = `Tema: ${attuale.nome}. Cambia`;
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="outline" size="icon-sm" aria-label={etichetta} title={etichetta} />}>
        <attuale.Icona />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="start" sideOffset={6} className="isolate z-50">
          <Menu.Popup className={FINESTRA}>
            <Menu.RadioGroup value={attuale.id} onValueChange={setTheme}>
              {VOCI.map(({ id, nome, Icona }) => (
                <Menu.RadioItem key={id} value={id} closeOnClick className={VOCE}>
                  <Icona />
                  {nome}
                  <Menu.RadioItemIndicator className="ml-auto pl-4"><Check /></Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
