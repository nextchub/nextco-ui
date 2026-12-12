// Iniziali del nome per il riquadro utente: al massimo due ("Anna Maria Rossi" → "AM")
export const iniziali = (nome: string) => nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
