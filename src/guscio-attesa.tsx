"use client";

import { useLayoutEffect, type ComponentProps } from "react";
import { Guscio } from "./guscio";

const SEGNA_MENU = `document.documentElement.toggleAttribute("data-menu-stretto",document.cookie.includes("sidebar_state=false"))`;

// Guscio da mostrare mentre arrivano i dati (fallback di <Suspense>), con dentro i posti vuoti della pagina.
// È già pronto prima della richiesta, quindi non sa se il menù era chiuso: lo disegna in entrambi i modi
// e lo script, prima che si veda qualcosa, fa comparire quello giusto.
export function GuscioAttesa(props: Omit<ComponentProps<typeof Guscio>, "apertoIniziale">) {
  // arrivando da un'altra pagina lo script non parte: ci pensa questo
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-menu-stretto", document.cookie.includes("sidebar_state=false"));
  }, []);
  return (
    <>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SEGNA_MENU }}
      />
      <div className="contents in-data-menu-stretto:hidden"><Guscio {...props} apertoIniziale /></div>
      <div className="hidden in-data-menu-stretto:contents"><Guscio {...props} apertoIniziale={false} /></div>
    </>
  );
}
