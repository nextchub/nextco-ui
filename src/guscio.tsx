"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Base } from "./base";
import { CambiaTema } from "./cambia-tema";
import { ColoreBarra } from "./colore-barra";
import { Separator } from "./ui/separator";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useRestringi,
} from "./ui/sidebar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import type { Utente } from "./utente";
import { UtenteMenu } from "./utente-menu";

type Props = {
  icona: ReactNode; // icona del progetto, 32 px: sta in cima al menù (il logo NextCo è solo nel login)
  titolo: string;
  sottotitolo?: string;
  menu: ReactNode; // voci del menù (es. <MenuVoci />)
  utente: Utente; // riquadro in fondo al menù, sempre presente
  extra?: ReactNode; // icone della barra in alto, subito dopo il tema
  barra?: ReactNode; // bottoni della pagina nella barra in alto, dopo le icone
  base?: string; // inizio degli indirizzi del progetto, se non è la radice (es. "/vetrina"): lì sotto ci sono /impostazioni e /impostazioni/profilo
  apertoIniziale?: boolean; // menù aperto o stretto alle icone: leggerlo dal cookie "sidebar_state"
  children?: ReactNode;
};

// Icona del progetto in cima al menù
function IconaMenu({ children }: { children: ReactNode }) {
  // size-8!: dentro i bottoni del menù le icone svg sarebbero forzate a 16 px
  return <motion.div {...useRestringi()} className="[&>svg]:size-8!">{children}</motion.div>;
}

// Guscio delle pagine NextCo: menù laterale (aperto, stretto alle icone, a scomparsa sul telefono) e barra in alto.
// Da 768 px in su il contenuto scorre nel suo pannello (tema.css), non nella finestra.
export function Guscio({ icona, titolo, sottotitolo, menu, utente, extra, barra, base = "", apertoIniziale = true, children }: Props) {
  return (
    <Base value={base}>
    <TooltipProvider>
      <ColoreBarra />
      <SidebarProvider defaultOpen={apertoIniziale}>
        <Sidebar collapsible="icon">
          <SidebarHeader className="px-(--lato) pt-3">
            <SidebarMenu>
              <SidebarMenuItem>
                {/* Il clic ricarica la pagina (scelta dell'utente) */}
                <SidebarMenuButton size="lg" onClick={() => location.reload()} title="Aggiorna la pagina" className="h-13 cursor-pointer rounded-sm p-2.5">
                  <IconaMenu>{icona}</IconaMenu>
                  <div className="grid min-w-0 flex-1 text-left text-sm leading-tight transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">
                    <span className="truncate font-semibold">{titolo}</span>
                    {sottotitolo && <span className="truncate text-xs text-muted-foreground">{sottotitolo}</span>}
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarSeparator className="mx-(--lato) my-1 data-horizontal:w-auto" />
          <SidebarContent>
            <SidebarGroup className="px-(--lato) py-0">{menu}</SidebarGroup>
          </SidebarContent>
          <SidebarSeparator className="mx-(--lato) data-horizontal:w-auto" />
          <SidebarFooter className="px-(--lato) py-3"><UtenteMenu {...utente} /></SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset className="min-w-0">
          {/* Tutto a sinistra (scelta dell'utente): a destra, nell'app installata, ci sono i tasti della finestra e ogni tanto l'indirizzo
              del sito, che Chrome mostra quando cambia il tema. Da md in su l'icona del menù è in asse con quelle del menù stretto */}
          <header className="barra-app sticky top-0 z-40 flex min-h-12 flex-wrap items-center gap-2 border-b bg-background/50 px-4 py-2 backdrop-blur-md md:flex-nowrap md:pl-[23px]">
            <Tooltip>
              <TooltipTrigger render={<SidebarTrigger className="-ml-1 md:ml-0" aria-label="Mostra o nascondi il menù" aria-keyshortcuts="Alt+\" />} />
              <TooltipContent side="bottom" align="start">
                Menù
                <kbd data-slot="kbd" className="bg-background/20 px-1.5 py-0.5 font-sans">Alt + \</kbd>
              </TooltipContent>
            </Tooltip>
            <Separator orientation="vertical" className="mx-1 h-6 w-px data-vertical:self-center" />
            <CambiaTema />
            {extra}
            {barra && (
              <>
                <Separator orientation="vertical" className="mx-1 h-6 w-px data-vertical:self-center" />
                <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 md:flex-nowrap">{barra}</div>
              </>
            )}
          </header>
          <div className="p-4 md:p-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
    </Base>
  );
}
