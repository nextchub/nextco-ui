# nextco-ui

Aspetto comune dei progetti NextCo: tema (Chiaro, Scuro, Grigio), logo, menù laterale, barra in alto e grafici.
Componenti in Base UI (shadcn stile `base-nova`). Si distribuisce il codice sorgente: nessuna compilazione.

## Installazione in un progetto Next.js

1. `npm install github:nextchub/nextco-ui#v3.1.1` (sempre un tag preciso: si cambia tag per aggiornare).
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
import { Guscio, MenuVoci, type VoceMenu } from "nextco-ui";

<Guscio icona={<IconaProgetto />} titolo="Nome app" sottotitolo="…" apertoIniziale={cookie !== "false"}
  menu={<MenuVoci voci={voci} attiva={idAttiva} />} extra={<>…icone…</>} barra={<>…bottoni…</>}
  utente={{ nome: "Mario Rossi", ruolo: "Titolare", esci }}>
  {contenuto}
</Guscio>
```

- `apertoIniziale`: valore del cookie `sidebar_state` (menù aperto o stretto alle icone).
- `icona`: ogni progetto ha la sua (32 px), la stessa dell'app e della scheda del browser. Il logo NextCo sta solo nella pagina di accesso.
- Barra in alto tutta a sinistra: menù | tema, `extra` (altre icone) | `barra` (bottoni della pagina). A destra niente: nell'app installata
  ci sono i tasti della finestra e, quando cambia il tema, per qualche secondo l'indirizzo del sito (lo mostra Chrome, non si può togliere).
- `utente`: obbligatorio, riquadro in fondo al menù; apre Profilo, Impostazioni ed Esci (`esci` = azione di uscita; senza, la voce non c'è).
- Ogni progetto ha `/impostazioni`, `/impostazioni/profilo` e `/impostazioni/tema` (vedi sotto). Se le pagine non partono dalla radice: `base="/vetrina"`.
- `MenuVoci` aggiunge da sé Impostazioni in fondo, dopo una linea, e ha già la ricerca in cima (casella "Cerca": filtra le voci, Invio apre la prima, Esc cancella).
- Alt+\ o Ctrl+\ apre e chiude il menù; l'apertura usa `motion` (va installato nel progetto).
- Da 768 px in su il contenuto scorre dentro il suo pannello, non nella finestra.
- Esporta anche i pezzi del menù (`SidebarMenu`, `SidebarMenuButton`, `useSidebar`…), `CambiaTema`, `TEMI`, `COLORI_BARRA`.

### Percorso

Sopra il titolo di ogni pagina, tranne quella principale. L'ultimo pezzo è la pagina in cui si è; Impostazioni, Profilo e Tema ce l'hanno già.

```tsx
<Percorso pezzi={[{ nome: "Ristorante", href: "/ristorante", icona: Utensils }, { nome: "Gift card" }]} className="mb-4" />
```

### Mentre arrivano i dati

`GuscioAttesa` (stesse proprietà di `Guscio`, senza `apertoIniziale`) come `fallback` di `<Suspense>`: menù e barra si vedono subito, col menù aperto o chiuso come l'ha lasciato la persona. Dentro vanno i posti vuoti della pagina. Quando arrivano i dati si passa dagli uni agli altri con una dissolvenza (serve React 19.3).

### Impostazioni, Profilo e Tema

Le crea il progetto, dentro un `layout.tsx` col suo `Guscio`:

```tsx
// src/app/impostazioni/page.tsx: elenco delle sottopagine, children = le sezioni del progetto
<PaginaImpostazioni><Sezione titolo="Notifiche">…</Sezione></PaginaImpostazioni>
// src/app/impostazioni/profilo/page.tsx: iniziali, nome, ruolo ed Esci, solo da leggere
<PaginaProfilo utente={utente} />
// src/app/impostazioni/tema/page.tsx: scelta del tema
<PaginaTema />
```

### Pagina di accesso

```tsx
import { CampoPassword, PaginaAccesso, Ricordami } from "nextco-ui";

<PaginaAccesso descrizione="Inserisci email e password del tuo account." foto={[foto1, foto2]}>
  <form>
    …i campi del progetto…
    <Ricordami />
    …bottone Accedi…
  </form>
</PaginaAccesso>
```

- `Ricordami`: va messa in ogni pagina di accesso, tra i campi e il bottone. Vuota all'inizio; se spuntata il modulo riceve `ricordami=on`.
  La durata la decide il progetto: con Neon Auth `rememberMe: f.get("ricordami") === "on"` in `signIn.email`.
- `foto`: immagini importate dal progetto (`import foto1 from "./foto-1.webp"`), consigliate 2000 px; senza, resta solo il modulo.
  In `next.config.ts` serve `images: { qualities: [75, 90] }`.

### App installabile sul computer

Nel `src/app/manifest.ts` del progetto: `display: "standalone"` e `display_override: ["window-controls-overlay"]` (tasti della finestra
dentro la nostra barra). Manifest e icone devono essere raggiungibili senza login.

## Grafici

Grafici di [Bklit](https://bklit.com/docs/components) (licenza MIT, testo in `src/grafici/LICENSE-bklit.txt`) in `src/grafici/`, da un ingresso a parte: chi non li importa non li carica.
Per ora Bar Chart e Ring Chart; i nostri ritocchi al loro codice sono segnati `nextco-ui:`.

1. Librerie (facoltative nel pacchetto, servono solo a chi usa i grafici): `npm install d3-scale d3-shape @number-flow/react`
   e `npm install -D @types/d3-scale @types/d3-shape`.
2. `globals.css`, insieme agli altri `@import`: `@import "nextco-ui/grafici.css";` (colori di base dei grafici, per Chiaro, Scuro e Grigio).
   Se il progetto non importa `nextco-ui/tema.css`, aggiungere anche `@source "../../node_modules/nextco-ui/src/grafici";`.
3. I colori delle serie sono del progetto (`--chart-1…5` o variabili proprie, in `:root` e `.dark, .grigio`), passati come `fill`/`color`.

```tsx
import { BarChart, Bar, Grid, ChartTooltip, RingChart, Ring, RingCenter } from "nextco-ui/grafici";
```

La durata delle animazioni la sceglie il progetto (`animationDuration`, in millisecondi); con "riduci movimento" Bklit le spegne da sé.

## Versioni

Tag `vX.Y.Z`; le prove per le anteprime sono `vX.Y.Z-rc.N`. I tag non si spostano mai.
Sviluppo: `npm install`, `npm test`, `npm run typecheck`.

## Licenza

Tutti i diritti riservati: il codice si può consultare, non copiare né riutilizzare senza permesso scritto. Vedi [LICENSE](LICENSE).
