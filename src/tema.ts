// Temi della famiglia NextCo (da passare a ThemeProvider: themes={TEMI})
export const TEMI = ["light", "dark", "grigio"];

export type SceltaTema = "light" | "dark" | "grigio" | "system";

const GIRO: Record<string, SceltaTema> = { light: "dark", dark: "grigio", grigio: "system", system: "light" };

// Bottone del tema: Chiaro → Scuro → Grigio → Automatico (segue il dispositivo) → Chiaro
export function prossimoTema(tema: string | undefined): SceltaTema {
  return (tema && GIRO[tema]) || "light";
}

// Colore della barra del telefono e dei tasti della finestra nell'app installata = --cornice in tema.css
export const COLORI_BARRA = { light: "#ebebeb", dark: "#050505", grigio: "#0e0d0b" };
