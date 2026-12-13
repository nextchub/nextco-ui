"use client";

import { Checkbox } from "@base-ui/react/checkbox";
import { Check } from "lucide-react";
import { useRef } from "react";

// Casella "Ricordami" dei moduli di accesso: vuota all'inizio; se è spuntata il modulo riceve ricordami=on.
// Quanto dura il collegamento lo decide il progetto quando riceve il modulo.
export function Ricordami() {
  const campo = useRef<HTMLInputElement>(null);
  return (
    <label className="flex w-fit items-center gap-3 text-sm select-none">
      <Checkbox.Root
        name="ricordami" inputRef={campo}
        // Dopo un errore React riporta il modulo ai valori iniziali: così il valore iniziale è l'ultima scelta
        onCheckedChange={(spuntata) => { if (campo.current) campo.current.defaultChecked = spuntata; }}
        className="relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-input transition-colors outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary"
      >
        <Checkbox.Indicator><Check className="size-3.5" /></Checkbox.Indicator>
      </Checkbox.Root>
      Ricordami su questo dispositivo
    </label>
  );
}
