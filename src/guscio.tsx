"use client";

import type { ReactNode } from "react";
import { CambiaTema } from "./cambia-tema";
import { LogoNextCo } from "./logo";
import { Separator } from "./ui/separator";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger,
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

// Guscio delle pagine NextCo: menù laterale (aperto, stretto alle icone, a scomparsa sul telefono) e barra in alto.
// Da 768 px in su il contenuto scorre nel suo pannello (tema.css), non nella finestra.
export function Guscio({ titolo, sottotitolo, menu, barra, piede, apertoIniziale = true, children }: Props) {
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={apertoIniziale}>
        <Sidebar collapsible="icon">
          <SidebarHeader className="px-1.5 pt-1.5">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" render={<div />} className="h-11 gap-2.5 rounded-sm p-1.5">
                  <LogoNextCo lato={28} />
                  <div className="grid min-w-0 flex-1 text-left text-sm leading-tight transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">
                    <span className="truncate font-semibold">{titolo}</span>
                    {sottotitolo && <span className="truncate text-xs text-muted-foreground">{sottotitolo}</span>}
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarHeader>
          <SidebarSeparator className="mx-1.5 my-1 data-horizontal:w-auto" />
          <SidebarContent>
            <SidebarGroup className="px-1.5 pt-1">{menu}</SidebarGroup>
          </SidebarContent>
          {piede && (
            <>
              <SidebarSeparator className="mx-1.5 data-horizontal:w-auto" />
              <SidebarFooter className="p-1.5">{piede}</SidebarFooter>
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
