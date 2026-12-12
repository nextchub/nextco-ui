"use client";

import { Menu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import { useTema, VOCI_TEMA } from "./temi";
import { Button } from "./ui/button";
import { FINESTRA, VOCE } from "./ui/menu";

// Bottone del tema: apre una finestrella con tutti i temi (scelta dell'utente)
export function CambiaTema() {
  const { attuale, cambia } = useTema();
  const etichetta = `Tema: ${attuale.nome}. Cambia`;
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="outline" size="icon-sm" aria-label={etichetta} title={etichetta} />}>
        <attuale.Icona />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="start" sideOffset={6} className="isolate z-50">
          <Menu.Popup className={FINESTRA}>
            <Menu.RadioGroup value={attuale.id} onValueChange={(id, { event }) => cambia(id, event)}>
              {VOCI_TEMA.map(({ id, nome, Icona }) => (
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
