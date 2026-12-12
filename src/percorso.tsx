import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";

export type Pezzo = { nome: string; href?: string; icona?: LucideIcon };

// Percorso sopra il titolo della pagina, come nel gestionale: sezione (con l'icona del menù) › scheda › scheda interna.
// L'ultimo pezzo è la pagina in cui si è: senza link. Nella pagina principale del progetto non si mette.
export function Percorso({ pezzi, className }: { pezzi: Pezzo[]; className?: string }) {
  return (
    <nav aria-label="Percorso" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground">
        {pezzi.map(({ nome, href, icona: Icona }, i) => {
          const contenuto = <>{Icona && <Icona className="size-4" aria-hidden />}{nome}</>;
          const ultimo = i === pezzi.length - 1;
          return (
            <Fragment key={i}>
              {i > 0 && <li aria-hidden><ChevronRight className="size-3.5" /></li>}
              <li>
                {href && !ultimo
                  ? <Link href={href} className="flex items-center gap-1.5 transition-colors hover:text-foreground">{contenuto}</Link>
                  : <span aria-current={ultimo ? "page" : undefined} className={`flex items-center gap-1.5 ${ultimo ? "text-foreground" : ""}`}>{contenuto}</span>}
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
