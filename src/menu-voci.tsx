"use client";

import type { LucideIcon } from "lucide-react";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "./ui/sidebar";

export type VoceMenu = { id: string; nome: string; icona: LucideIcon; href: string };

// Voci del menù laterale; sul telefono il clic chiude il menù a scomparsa
export function MenuVoci({ voci, attiva }: { voci: VoceMenu[]; attiva: string | null }) {
  const { isMobile, setOpenMobile } = useSidebar();
  return (
    <SidebarMenu className="gap-1">
      {voci.map(({ id, nome, icona: Icona, href }) => (
        <SidebarMenuItem key={id}>
          <SidebarMenuButton
            render={<a href={href} aria-current={id === attiva ? "location" : undefined} onClick={() => setOpenMobile(false)} />}
            isActive={id === attiva} tooltip={nome} className={isMobile ? "h-11" : "h-9 group-data-[collapsible=icon]:h-9!"}
          >
            <Icona />
            <span>{nome}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
