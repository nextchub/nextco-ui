// @ts-expect-error il pacchetto non ha i tipi di Node, servono solo qui
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COLORI_BARRA } from "./tema";

describe("COLORI_BARRA", () => {
  it("sono gli stessi colori della cornice in tema.css (chiaro, scuro, grigio)", () => {
    const css: string = readFileSync(new URL("./tema.css", import.meta.url), "utf8");
    expect([...css.matchAll(/--cornice: (#\w+);/g)].map((m) => m[1])).toEqual([COLORI_BARRA.light, COLORI_BARRA.dark, COLORI_BARRA.grigio]);
  });
});
