"use client";

import { Palette, UserRound } from "lucide-react";
import { createContext, useContext } from "react";

// Inizio degli indirizzi del progetto (es. "/vetrina"; vuoto = dalla radice): lo mette Guscio, lo leggono menù e riquadro utente
export const Base = createContext("");

// Sottopagine di Impostazioni presenti in ogni progetto NextCo (scelta dell'utente)
export const SOTTOPAGINE = [
  { id: "profilo", nome: "Profilo", descrizione: "Nome e ruolo", Icona: UserRound },
  { id: "tema", nome: "Tema", descrizione: "Colori chiari, scuri o automatici", Icona: Palette },
];

export function useImpostazioni() {
  const href = `${useContext(Base)}/impostazioni`;
  return { href, sottopagine: SOTTOPAGINE.map((s) => ({ ...s, href: `${href}/${s.id}` })) };
}
