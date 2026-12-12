"use client";

import { Menu } from "@base-ui/react/menu";
import { EllipsisVertical, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { startTransition } from "react";
import { iniziali } from "./iniziali";
import { FINESTRA, VOCE } from "./ui/menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useRestringi, useSidebar } from "./ui/sidebar";

export type Utente = {
  nome: string;
  ruolo?: string;
  esci?: () => void | Promise<void>; // senza, il riquadro non ha il menù ⋮
};

// Riquadro dell'utente in fondo al menù: gemello di quello del logo. Da stretto restano solo le iniziali, più piccole e centrate
export function UtenteMenu({ nome, ruolo, esci }: Utente) {
  const { isMobile } = useSidebar();
  const restringi = useRestringi();
  const contenuto = (
    <>
      <motion.div
        {...restringi} aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted text-sm text-muted-foreground"
      >
        {iniziali(nome)}
      </motion.div>
      <div className="grid min-w-0 flex-1 text-left text-sm leading-tight transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">
        <span className="truncate font-medium">{nome}</span>
        {ruolo && <span className="truncate text-xs text-muted-foreground">{ruolo}</span>}
      </div>
      {esci && <EllipsisVertical className="transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0" />}
    </>
  );
  const misure = "h-13 rounded-sm p-2.5";
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        {esci ? (
          <Menu.Root>
            <SidebarMenuButton size="lg" render={<Menu.Trigger />} aria-label={`Menù utente: ${nome}`} className={misure}>
              {contenuto}
            </SidebarMenuButton>
            <Menu.Portal>
              <Menu.Positioner side={isMobile ? "top" : "right"} align="end" sideOffset={8} className="isolate z-50">
                <Menu.Popup className={FINESTRA}>
                  <Menu.Item onClick={() => startTransition(() => esci())} className={VOCE}>
                    <LogOut />
                    Esci
                  </Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        ) : (
          <SidebarMenuButton size="lg" render={<div />} className={misure}>{contenuto}</SidebarMenuButton>
        )}
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
