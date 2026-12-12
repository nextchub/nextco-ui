"use client";

import { ChevronRight, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SOTTOPAGINE, useImpostazioni } from "./base";
import { filtraVoci } from "./filtra-voci";
import {
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, useSidebar,
} from "./ui/sidebar";

export const vociImpostazioni = (cerca: string) => filtraVoci([{ nome: "Impostazioni" }, ...SOTTOPAGINE], cerca).map((v) => v.nome);

// Impostazioni: sempre ultima voce, dopo una linea, con dentro le sottopagine (scelta dell'utente).
// Si vedono quando si è nelle impostazioni o quando le si cerca.
export function MenuImpostazioni({ cerca, onVai }: { cerca: string; onVai: () => void }) {
  const { isMobile, state } = useSidebar();
  const { href, sottopagine } = useImpostazioni();
  const qui = usePathname();
  const dentro = qui === href || qui.startsWith(`${href}/`);
  const trovate = vociImpostazioni(cerca);
  if (trovate.length === 0) return null;
  const mostrate = dentro ? sottopagine : cerca.trim() ? sottopagine.filter((s) => trovate.includes(s.nome)) : [];
  const aperta = mostrate.length > 0;
  const stretto = state === "collapsed" && !isMobile;
  return (
    <SidebarMenu className="separa-sopra">
      <SidebarMenuItem>
        <SidebarMenuButton
          render={<Link data-trovata={trovate.includes("Impostazioni") || undefined} href={href} aria-current={qui === href ? "page" : undefined} onClick={onVai} />}
          isActive={qui === href || (dentro && stretto)} tooltip="Impostazioni" className={isMobile ? "h-11" : "h-9"}
        >
          <Settings />
          <span className="flex-1 transition-opacity duration-200 group-data-[collapsible=icon]:opacity-0">Impostazioni</span>
          <ChevronRight className={`transition-[rotate,opacity] duration-200 group-data-[collapsible=icon]:opacity-0 ${aperta ? "rotate-90" : ""}`} />
        </SidebarMenuButton>
        {aperta && (
          <SidebarMenuSub className="mt-1">
            {mostrate.map((s) => (
              <SidebarMenuSubItem key={s.id}>
                <SidebarMenuSubButton
                  render={<Link data-trovata={trovate.includes(s.nome) || undefined} href={s.href} aria-current={qui === s.href ? "page" : undefined} onClick={onVai} />}
                  isActive={qui === s.href} className={isMobile ? "h-11" : "h-8"}
                >
                  <span>{s.nome}</span>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        )}
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
