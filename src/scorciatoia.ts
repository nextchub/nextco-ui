type Tasto = Pick<KeyboardEvent, "key" | "code" | "altKey" | "ctrlKey" | "metaKey">;

// Alt+\ oppure Ctrl+\ apre e chiude il menù. Vale il carattere "\" (tastiera italiana) o il tasto "\" americano
// (sul Mac Alt cambia il carattere); con Alt e Ctrl insieme no (è AltGr su Windows), con Cmd neanche.
export function eScorciatoiaMenu(e: Tasto) {
  return e.altKey !== e.ctrlKey && !e.metaKey && (e.key === "\\" || e.code === "Backslash");
}
