"use client";

import { useSyncExternalStore } from "react";

// Ora (ore e minuti) e data di oggi sopra "Benvenuto"; solo nel browser, così non cambia tra server e telefono
const iscriviti = (avvisa: () => void) => {
  const id = setInterval(avvisa, 1000);
  return () => clearInterval(id);
};
const minuto = () => Math.floor(Date.now() / 60000);
const ora = new Intl.DateTimeFormat("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" });
const data = new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Rome" });

export function OraData() {
  const m = useSyncExternalStore(iscriviti, minuto, () => null);
  const quando = m === null ? null : new Date(m * 60000);
  return (
    <div className="space-y-1 font-light text-muted-foreground">
      <div className="text-4xl tabular-nums tracking-tight">{quando ? ora.format(quando) : " "}</div>
      <div className="text-sm first-letter:uppercase">{quando ? data.format(quando) : " "}</div>
    </div>
  );
}
