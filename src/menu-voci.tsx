"use client";

import type { LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { CercaMenu } from "./cerca-menu";
import { filtraVoci } from "./filtra-voci";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "./ui/sidebar";

export type VoceMenu = { id: string; nome: string; icona: LucideIcon; href: string };

// Voci del menù laterale con la ricerca in cima; sul telefono il clic chiude il menù a scomparsa
export function MenuVoci({ voci, attiva }: { voci: VoceMenu[]; attiva: string | null }) {
  const { isMobile, state, setOpenMobile } = useSidebar();
  const [testo, setCerca] = useState("");
  const elenco = useRef<HTMLUListElement>(null);
  // Menù stretto: la ricerca non si vede, quindi non filtra
  const cerca = state === "collapsed" && !isMobile ? "" : testo;
  const mostrate = filtraVoci(voci, cerca);
  return (
    <>
      {/* Invio = prima voce trovata */}
      <CercaMenu cerca={cerca} setCerca={setCerca} onInvio={() => elenco.current?.querySelector("a")?.click()} />
      {mostrate.length === 0 && <p className="px-2.5 text-sm text-muted-foreground">Nessuna voce</p>}
      <SidebarMenu ref={elenco} className="gap-1">
        {mostrate.map(({ id, nome, icona: Icona, href }) => (
          <SidebarMenuItem key={id}>
            <SidebarMenuButton
              render={<a href={href} aria-current={id === attiva ? "location" : undefined} onClick={() => { setCerca(""); setOpenMobile(false); }} />}
              isActive={id === attiva} tooltip={nome} className={isMobile ? "h-11" : "h-9"}
            >
              <Icona />
              <span>{nome}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </>
  );
}
