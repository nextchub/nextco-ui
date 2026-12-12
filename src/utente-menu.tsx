"use client";

import { Menu } from "@base-ui/react/menu";
import { EllipsisVertical, LogOut, Settings, UserRound } from "lucide-react";
import { motion } from "motion/react";
import { startTransition } from "react";
import Link from "next/link";
import { useImpostazioni } from "./base";
import { iniziali } from "./iniziali";
import { FINESTRA, LINEA, VOCE } from "./ui/menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useRestringi, useSidebar } from "./ui/sidebar";
import type { Utente } from "./utente";

// Riquadro dell'utente in fondo al menù: gemello di quello del logo. Da stretto restano solo le iniziali, più piccole e centrate
export function UtenteMenu({ nome, ruolo, esci }: Utente) {
  const { isMobile, state, setOpenMobile } = useSidebar();
  const { href: impostazioni } = useImpostazioni();
  const stretto = state === "collapsed" && !isMobile;
  const chiudi = () => setOpenMobile(false);
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Menu.Root>
          <SidebarMenuButton size="lg" render={<Menu.Trigger />} aria-label={`Menù utente: ${nome}`} className="h-13 rounded-sm p-2.5">
            <motion.div
              {...useRestringi()} aria-hidden
              className="flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted text-sm text-muted-foreground"
            >
              {iniziali(nome)}
            </motion.div>
            <div className="grid min-w-0 flex-1 text-left text-sm leading-tight transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">
              <span className="truncate font-medium">{nome}</span>
              {ruolo && <span className="truncate text-xs text-muted-foreground">{ruolo}</span>}
            </div>
            <EllipsisVertical className="transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0" />
          </SidebarMenuButton>
          <Menu.Portal>
            <Menu.Positioner side={isMobile ? "top" : "right"} align="end" sideOffset={isMobile ? 8 : 16} className="isolate z-50">
              <Menu.Popup className={`${FINESTRA} min-w-48`}>
                {/* Il nome si ripete solo a menù stretto, dove nel riquadro restano le sole iniziali (scelta dell'utente) */}
                {stretto && (
                  <>
                    <div className="grid px-2 py-1.5 leading-tight">
                      <span className="truncate font-medium">{nome}</span>
                      {ruolo && <span className="truncate text-xs text-muted-foreground">{ruolo}</span>}
                    </div>
                    <Menu.Separator className={LINEA} />
                  </>
                )}
                <Menu.LinkItem closeOnClick render={<Link href={`${impostazioni}/profilo`} />} onClick={chiudi} className={VOCE}>
                  <UserRound />
                  Profilo
                </Menu.LinkItem>
                <Menu.LinkItem closeOnClick render={<Link href={impostazioni} />} onClick={chiudi} className={VOCE}>
                  <Settings />
                  Impostazioni
                </Menu.LinkItem>
                {esci && (
                  <>
                    <Menu.Separator className={LINEA} />
                    <Menu.Item onClick={() => startTransition(() => esci())} className={VOCE}>
                      <LogOut />
                      Esci
                    </Menu.Item>
                  </>
                )}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
