"use client";

import { Menu } from "@base-ui/react/menu";
import { EllipsisVertical, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { startTransition } from "react";
import { iniziali } from "./iniziali";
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
                <Menu.Popup className="min-w-40 rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0">
                  <Menu.Item
                    onClick={() => startTransition(() => esci())}
                    className={`flex cursor-default items-center gap-2 rounded-md px-2 outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground ${isMobile ? "h-11" : "h-8"}`}
                  >
                    <LogOut className="size-4" />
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
