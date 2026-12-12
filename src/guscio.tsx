"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { CambiaTema } from "./cambia-tema";
import { LogoNextCo } from "./logo";
import { Separator } from "./ui/separator";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useMolla, useSidebar,
} from "./ui/sidebar";
import { TooltipProvider } from "./ui/tooltip";

type Props = {
  titolo: string;
  sottotitolo?: string;
  menu: ReactNode; // voci del menù (es. <MenuVoci />)
  barra?: ReactNode; // bottoni della barra in alto, prima del tema
  piede?: ReactNode; // in fondo al menù (es. Esci)
  apertoIniziale?: boolean; // menù aperto o stretto alle icone: leggerlo dal cookie "sidebar_state"
  children: ReactNode;
};

// Logo in cima al menù: 32px da aperto; da stretto rimpicciolisce a 28px e si centra sopra le icone (scelta dell'utente)
function LogoMenu() {
  const { state, isMobile } = useSidebar();
  const stretto = state === "collapsed" && !isMobile;
  return (
    <motion.div initial={false} animate={stretto ? { x: -8, scale: 0.875 } : { x: 0, scale: 1 }} transition={useMolla()} style={{ originX: 0 }}>
      <LogoNextCo lato={32} />
    </motion.div>
  );
}

// Guscio delle pagine NextCo: menù laterale (aperto, stretto alle icone, a scomparsa sul telefono) e barra in alto.
// Da 768 px in su il contenuto scorre nel suo pannello (tema.css), non nella finestra.
export function Guscio({ titolo, sottotitolo, menu, barra, piede, apertoIniziale = true, children }: Props) {
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={apertoIniziale}>
        <Sidebar collapsible="icon">
          <SidebarHeader className="px-2.5 pt-2.5">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" render={<div />} className="h-13 rounded-sm p-2.5">
                  <LogoMenu />
                  <div className="grid min-w-0 flex-1 text-left text-sm leading-tight transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">
                    <span className="truncate font-semibold">{titolo}</span>
                    {sottotitolo && <span className="truncate text-xs text-muted-foreground">{sottotitolo}</span>}
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarSeparator className="mx-2.5 my-1 data-horizontal:w-auto" />
          <SidebarContent>
            <SidebarGroup className="px-2.5 py-0">{menu}</SidebarGroup>
          </SidebarContent>
          {piede && (
            <>
              <SidebarSeparator className="mx-2.5 data-horizontal:w-auto" />
              <SidebarFooter className="p-2.5">{piede}</SidebarFooter>
            </>
          )}
          <SidebarRail />
        </Sidebar>
        <SidebarInset className="min-w-0">
          <header className="barra-app sticky top-0 z-40 flex min-h-12 flex-wrap items-center gap-2 border-b bg-background/50 px-4 py-2 backdrop-blur-md lg:px-6">
            <SidebarTrigger className="-ml-1" aria-label="Mostra o nascondi il menù" />
            <Separator orientation="vertical" className="mx-1 h-6 w-px data-vertical:self-center" />
            <div className="flex flex-1 flex-wrap items-center gap-2">{barra}</div>
            <CambiaTema />
          </header>
          <div className="p-4 md:p-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
