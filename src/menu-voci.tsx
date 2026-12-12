"use client";

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { CercaMenu } from "./cerca-menu";
import { filtraVoci } from "./filtra-voci";
import { MenuImpostazioni, vociImpostazioni } from "./menu-impostazioni";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "./ui/sidebar";

export type VoceMenu = { id: string; nome: string; icona: LucideIcon; href: string };

// Voci del menù laterale con la ricerca in cima e Impostazioni in fondo; sul telefono il clic chiude il menù a scomparsa
export function MenuVoci({ voci, attiva }: { voci: VoceMenu[]; attiva: string | null }) {
  const { isMobile, state, setOpenMobile } = useSidebar();
  const [testo, setCerca] = useState("");
  const elenco = useRef<HTMLDivElement>(null);
  // Menù stretto: la ricerca non si vede, quindi non filtra
  const cerca = state === "collapsed" && !isMobile ? "" : testo;
  const mostrate = filtraVoci(voci, cerca);
  const vai = () => { setCerca(""); setOpenMobile(false); };
  return (
    <div ref={elenco}>
      {/* Invio = prima voce trovata */}
      <CercaMenu cerca={cerca} setCerca={setCerca} onInvio={() => elenco.current?.querySelector<HTMLElement>("a[data-trovata]")?.click()} />
      {mostrate.length + vociImpostazioni(cerca).length === 0 && <p className="px-2.5 text-sm text-muted-foreground">Nessuna voce</p>}
      <SidebarMenu className="gap-1">
        {mostrate.map(({ id, nome, icona: Icona, href }) => (
          <SidebarMenuItem key={id}>
            <SidebarMenuButton
              // nella stessa pagina (#sezione) un link semplice, verso le altre quello di Next
              render={href.startsWith("#")
                ? <a data-trovata href={href} aria-current={id === attiva ? "location" : undefined} onClick={vai} />
                : <Link data-trovata href={href} aria-current={id === attiva ? "page" : undefined} onClick={vai} />}
              isActive={id === attiva} tooltip={nome} className={isMobile ? "h-11" : "h-9"}
            >
              <Icona />
              <span>{nome}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <MenuImpostazioni cerca={cerca} onVai={vai} />
    </div>
  );
}
