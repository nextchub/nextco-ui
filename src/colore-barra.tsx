"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { COLORI_BARRA } from "./tema";

const nessuno = () => () => {};

// Colore della barra del telefono e dei tasti della finestra (app installata): segue il tema scelto nell'app.
// React porta questi <meta> in <head>. Prima che la pagina si attivi vale il tema del dispositivo.
export function ColoreBarra() {
  const { resolvedTheme } = useTheme();
  const attiva = useSyncExternalStore(nessuno, () => true, () => false);
  if (!attiva || !resolvedTheme) {
    return (
      <>
        <meta name="theme-color" media="(prefers-color-scheme: light)" content={COLORI_BARRA.light} />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content={COLORI_BARRA.dark} />
      </>
    );
  }
  return <meta name="theme-color" content={COLORI_BARRA[resolvedTheme as keyof typeof COLORI_BARRA] ?? COLORI_BARRA.light} />;
}
