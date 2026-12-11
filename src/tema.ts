// Temi della famiglia NextCo (da passare a ThemeProvider: themes={TEMI})
export const TEMI = ["light", "dark", "grigio"];

export type SceltaTema = "light" | "dark" | "grigio" | "system";

const GIRO: Record<string, SceltaTema> = { light: "dark", dark: "grigio", grigio: "system", system: "light" };

// Bottone del tema: Chiaro → Scuro → Grigio → Automatico (segue il dispositivo) → Chiaro
export function prossimoTema(tema: string | undefined): SceltaTema {
  return (tema && GIRO[tema]) || "light";
}
