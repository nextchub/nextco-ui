import { describe, expect, it } from "vitest";
import { eScorciatoiaMenu } from "./scorciatoia";

const tasto = (t: Partial<KeyboardEvent>) => ({ key: "", code: "", altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, ...t });

describe("eScorciatoiaMenu", () => {
  it("Alt+\\ apre e chiude il menù", () => {
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backslash", altKey: true }))).toBe(true);
  });
  it("funziona anche se Alt cambia il carattere (Mac) o sulla tastiera italiana", () => {
    expect(eScorciatoiaMenu(tasto({ key: "«", code: "Backslash", altKey: true }))).toBe(true);
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backquote", altKey: true }))).toBe(true);
  });
  it("anche Ctrl+\\", () => {
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backslash", ctrlKey: true }))).toBe(true);
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backquote", ctrlKey: true }))).toBe(true);
  });
  it("Ctrl+B non fa più niente", () => {
    expect(eScorciatoiaMenu(tasto({ key: "b", code: "KeyB", ctrlKey: true }))).toBe(false);
    expect(eScorciatoiaMenu(tasto({ key: "b", code: "KeyB", metaKey: true }))).toBe(false);
  });
  it("serve Alt o Ctrl da solo: senza, con tutti e due (AltGr) o con Cmd non vale", () => {
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backslash" }))).toBe(false);
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backslash", altKey: true, ctrlKey: true }))).toBe(false);
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backslash", altKey: true, metaKey: true }))).toBe(false);
    expect(eScorciatoiaMenu(tasto({ key: "\\", code: "Backslash", ctrlKey: true, metaKey: true }))).toBe(false);
  });
});
