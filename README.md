# nextco-ui

Aspetto comune dei progetti NextCo: tema (Chiaro, Scuro, Grigio), logo, menù laterale e barra in alto.
Componenti in Base UI (shadcn stile `base-nova`). Si distribuisce il codice sorgente: nessuna compilazione.

## Installazione in un progetto Next.js

1. `npm install github:nextchub/nextco-ui#v1.0.0` (sempre un tag preciso: si cambia tag per aggiornare).
2. `next.config.ts`: `transpilePackages: ["nextco-ui"]`.
3. `src/app/globals.css`, in cima:
   ```css
   @import "tailwindcss";
   @import "tw-animate-css";
   @import "shadcn/tailwind.css";
   @import "nextco-ui/tema.css";
   @source "../../node_modules/nextco-ui/src";
   ```
   Dopo, solo le variabili proprie del progetto (es. colori dei grafici, in `:root` e `.dark, .grigio`).
4. `src/app/layout.tsx`: carattere Figtree con `variable: "--font-sans"` sull'`<html>` e
   `<ThemeProvider attribute="class" themes={TEMI} defaultTheme="system" enableSystem>` (da `next-themes`).

## Uso

```tsx
import { Guscio, MenuVoci, LogoNextCo, type VoceMenu } from "nextco-ui";

<Guscio titolo="Nome app" sottotitolo="…" apertoIniziale={cookie !== "false"}
  menu={<MenuVoci voci={voci} attiva={idAttiva} />} barra={<>…bottoni…</>} piede={<>…Esci…</>}>
  {contenuto}
</Guscio>
```

- `apertoIniziale`: valore del cookie `sidebar_state` (menù aperto o stretto alle icone).
- `MenuVoci` ha già la ricerca in cima (casella "Cerca": filtra le voci, Invio apre la prima, Esc cancella).
- Alt+\ o Ctrl+\ apre e chiude il menù; l'apertura usa `motion` (va installato nel progetto).
- Da 768 px in su il contenuto scorre dentro il suo pannello, non nella finestra.
- Esporta anche i pezzi del menù (`SidebarMenu`, `SidebarMenuButton`, `useSidebar`…), `CambiaTema`, `prossimoTema`, `TEMI`.

## Versioni

Tag `vX.Y.Z`; le prove per le anteprime sono `vX.Y.Z-rc.N`. I tag non si spostano mai.
Sviluppo: `npm install`, `npm test`, `npm run typecheck`.
