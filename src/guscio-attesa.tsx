"use client";

import { useLayoutEffect, useSyncExternalStore, ViewTransition, type ComponentProps } from "react";
import { Guscio } from "./guscio";

const nessuno = () => () => {};
const SEGNA_MENU = `document.documentElement.toggleAttribute("data-menu-stretto",document.cookie.includes("sidebar_state=false"))`;

// Guscio da mostrare mentre arrivano i dati (fallback di <Suspense>), con dentro i posti vuoti della pagina.
// È già pronto prima della richiesta, quindi non sa se il menù era chiuso: lo disegna in entrambi i modi
// e lo script, prima che si veda qualcosa, fa comparire quello giusto.
export function GuscioAttesa(props: Omit<ComponentProps<typeof Guscio>, "apertoIniziale">) {
  // arrivando da un'altra pagina lo script non parte: ci pensa questo
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-menu-stretto", document.cookie.includes("sidebar_state=false"));
  }, []);
  // Dissolvenza dai posti vuoti ai dati. Se la pagina arriva dal server il browser sfuma la foto di tutta la pagina;
  // se l'attesa è disegnata nel browser React sfuma solo questi contenitori, che quindi devono avere un riquadro e uno sfondo.
  const nelBrowser = useSyncExternalStore(nessuno, () => true, () => false);
  return (
    <>
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SEGNA_MENU }}
      />
      <ViewTransition exit="auto" default="none">
        <div className={`${nelBrowser ? "block bg-background" : "contents"} in-data-menu-stretto:hidden`}><Guscio {...props} apertoIniziale /></div>
        <div className={`hidden ${nelBrowser ? "bg-background in-data-menu-stretto:block" : "in-data-menu-stretto:contents"}`}><Guscio {...props} apertoIniziale={false} /></div>
      </ViewTransition>
    </>
  );
}
