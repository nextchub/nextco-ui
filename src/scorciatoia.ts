type Tasto = Pick<KeyboardEvent, "key" | "code" | "altKey" | "ctrlKey" | "metaKey">;

// Alt+\ apre e chiude il menù. Vale il carattere "\" (tastiera italiana) o il tasto "\" americano
// (sul Mac Alt cambia il carattere); con Ctrl o Cmd no (AltGr su Windows = Ctrl+Alt).
export function eScorciatoiaMenu(e: Tasto) {
  return e.altKey && !e.ctrlKey && !e.metaKey && (e.key === "\\" || e.code === "Backslash");
}
