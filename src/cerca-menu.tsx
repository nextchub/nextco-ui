"use client";

import { Search, X } from "lucide-react";
import { useRef } from "react";
import { Input } from "./ui/input";
import { useSidebar } from "./ui/sidebar";

// Casella "Cerca" in cima alle voci, sempre visibile mentre scorrono. Menù stretto: resta solo la lente,
// che lo apre pronto per scrivere (così le icone sotto non si spostano).
export function CercaMenu({ cerca, setCerca, onInvio }: { cerca: string; setCerca: (testo: string) => void; onInvio: () => void }) {
  const casella = useRef<HTMLInputElement>(null);
  const { state, isMobile, setOpen } = useSidebar();
  const stretto = state === "collapsed" && !isMobile;
  return (
    <div className="sticky top-0 z-10 mb-1 bg-sidebar pt-1 pb-2">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={casella} placeholder="Cerca" aria-label="Cerca nel menù" value={cerca} tabIndex={stretto ? -1 : undefined}
          className={`rounded-md pl-8.5 ${isMobile ? "h-11" : "h-9"} ${stretto ? "pr-0 placeholder:text-transparent" : "pr-8"}`}
          onChange={(e) => setCerca(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setCerca("");
            if (e.key === "Enter" && cerca.trim()) onInvio();
          }}
        />
        {stretto && (
          <button
            type="button" aria-label="Cerca nel menù" title="Cerca" className="absolute inset-0 rounded-md"
            onClick={() => { setOpen(true); casella.current?.focus(); }}
          />
        )}
        {cerca && !stretto && (
          <button
            type="button" aria-label="Cancella la ricerca"
            className="absolute inset-y-0 right-0 flex w-8 items-center justify-center text-muted-foreground hover:text-foreground"
            onClick={() => { setCerca(""); casella.current?.focus(); }}
          >
            <X className="size-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
