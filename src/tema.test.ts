// @ts-expect-error il pacchetto non ha i tipi di Node, servono solo qui
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COLORI_BARRA, prossimoTema } from "./tema";

describe("prossimoTema", () => {
  it("gira Chiaro → Scuro → Grigio → Automatico → Chiaro", () => {
    expect(prossimoTema("light")).toBe("dark");
    expect(prossimoTema("dark")).toBe("grigio");
    expect(prossimoTema("grigio")).toBe("system");
    expect(prossimoTema("system")).toBe("light");
  });
  it("riparte da Chiaro se il tema è sconosciuto o non ancora letto", () => {
    expect(prossimoTema(undefined)).toBe("light");
    expect(prossimoTema("blu")).toBe("light");
  });
});

describe("COLORI_BARRA", () => {
  it("sono gli stessi colori della cornice in tema.css (chiaro, scuro, grigio)", () => {
    const css: string = readFileSync(new URL("./tema.css", import.meta.url), "utf8");
    expect([...css.matchAll(/--cornice: (#\w+);/g)].map((m) => m[1])).toEqual([COLORI_BARRA.light, COLORI_BARRA.dark, COLORI_BARRA.grigio]);
  });
});
