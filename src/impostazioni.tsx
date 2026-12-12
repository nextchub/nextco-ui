"use client";

import { ChevronRight, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { startTransition, type ReactNode } from "react";
import { useImpostazioni } from "./base";
import { iniziali } from "./iniziali";
import { Percorso } from "./percorso";
import { useTema, VOCI_TEMA } from "./temi";
import { Button } from "./ui/button";
import type { Utente } from "./utente";

// Riquadro con titolo delle pagine di Impostazioni: lo usano anche i progetti per le loro sezioni
export function Sezione({ titolo, descrizione, children }: { titolo: string; descrizione?: string; children: ReactNode }) {
  return (
    <section className="rounded-md border bg-livello-1 p-4 md:p-5">
      <h2 className="font-medium">{titolo}</h2>
      {descrizione && <p className="mt-1 text-sm text-muted-foreground">{descrizione}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

// Percorso e titolo delle pagine di Impostazioni
function Pagina({ titolo, children }: { titolo: string; children: ReactNode }) {
  const { href } = useImpostazioni();
  const radice = { nome: "Impostazioni", href, icona: Settings };
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Percorso pezzi={titolo === radice.nome ? [radice] : [radice, { nome: titolo }]} />
      <h1 className="text-2xl font-semibold">{titolo}</h1>
      {children}
    </div>
  );
}

// Elenco delle sottopagine; children = le sezioni proprie del progetto
export function PaginaImpostazioni({ children }: { children?: ReactNode }) {
  const { sottopagine } = useImpostazioni();
  return (
    <Pagina titolo="Impostazioni">
      <nav aria-label="Impostazioni" className="divide-y overflow-hidden rounded-md border bg-livello-1">
        {sottopagine.map(({ id, nome, descrizione, href, Icona }) => (
          <Link key={id} href={href} className="flex items-center gap-4 p-4 outline-none hover:bg-muted/50 focus-visible:bg-muted/50 md:px-5">
            <Icona className="size-4 shrink-0 text-muted-foreground" />
            <span className="min-w-0 flex-1">
              <span className="block font-medium">{nome}</span>
              <span className="block text-sm text-muted-foreground">{descrizione}</span>
            </span>
            <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
          </Link>
        ))}
      </nav>
      {children}
    </Pagina>
  );
}

export function PaginaTema() {
  const { attuale, cambia } = useTema();
  return (
    <Pagina titolo="Tema">
      <Sezione titolo="Aspetto" descrizione="Vale per questo dispositivo. Automatico segue l'impostazione del telefono o del computer.">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Tema">
          {VOCI_TEMA.map(({ id, nome, Icona }) => (
            <Button
              key={id} variant={id === attuale.id ? "default" : "outline"} aria-pressed={id === attuale.id}
              className="h-9 max-md:h-11" onClick={(e) => cambia(id, e.nativeEvent)}
            >
              <Icona />
              {nome}
            </Button>
          ))}
        </div>
      </Sezione>
    </Pagina>
  );
}

// Solo da leggere (scelta dell'utente); children = le sezioni proprie del progetto
export function PaginaProfilo({ utente: { nome, ruolo, esci }, children }: { utente: Utente; children?: ReactNode }) {
  return (
    <Pagina titolo="Profilo">
      <section className="flex flex-wrap items-center gap-4 rounded-md border bg-livello-1 p-4 md:p-5">
        <div aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-lg border bg-muted text-xl text-muted-foreground">
          {iniziali(nome)}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg font-medium">{nome}</h2>
          {ruolo && <p className="truncate text-sm text-muted-foreground">{ruolo}</p>}
        </div>
        {esci && (
          <Button variant="outline" className="max-md:h-11" onClick={() => startTransition(() => esci())}>
            <LogOut />
            Esci
          </Button>
        )}
      </section>
      {children}
    </Pagina>
  );
}
