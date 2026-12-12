import * as motion from "motion/react-client";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { CambiaTema } from "./cambia-tema";
import { ColoreBarra } from "./colore-barra";
import { FotoAccesso } from "./foto-accesso";
import { LogoNextCo } from "./logo";
import { OraData } from "./ora-data";

// Pagina di accesso dei progetti NextCo: foto a sinistra (le dà il progetto; sul telefono non ci sono) e modulo a destra.
// children = il modulo del progetto, con i suoi campi. Senza foto resta solo la metà del modulo.
export function PaginaAccesso({ descrizione, foto = [], children }: { descrizione: string; foto?: StaticImageData[]; children: ReactNode }) {
  return (
    <div className="h-dvh bg-[var(--cornice)] md:px-12 md:pt-20 md:pb-8 lg:px-24 xl:px-32">
      <ColoreBarra />
      {/* Barra in alto come nell'app (3rem), alta quanto i tasti della finestra e trascinabile nell'app installata; sotto, la scheda è centrata */}
      <div className="barra-app hidden md:block" />
      <div className="flex h-full gap-5 bg-[var(--pannello)] md:rounded-3xl md:p-2 md:shadow-[var(--pannello-ombra)]">
        {foto.length > 0 && (
          <div className="relative hidden overflow-hidden rounded-2xl lg:block lg:w-1/2">
            <FotoAccesso foto={foto} />
          </div>
        )}
        <div className="relative flex flex-1 flex-col overflow-y-auto p-8">
          <div className="absolute inset-x-4 top-4 flex items-center justify-between md:inset-x-2 md:top-0">
            <LogoNextCo lato={44} />
            <CambiaTema />
          </div>
          {/* m-auto: al centro se c'è posto, altrimenti si scorre senza tagliare niente in alto */}
          <motion.div
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}
            className="m-auto w-full max-w-md space-y-10 py-16"
          >
            <div className="space-y-4 text-center">
              <OraData />
              <h1 className="pt-4 text-3xl font-semibold tracking-tight">Benvenuto</h1>
              <div className="mx-auto max-w-xl text-muted-foreground">{descrizione}</div>
            </div>
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
