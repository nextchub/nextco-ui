import { describe, expect, it } from "vitest";
import { filtraVoci } from "./filtra-voci";

const voci = [{ nome: "Stato" }, { nome: "Velocità di rete" }, { nome: "Sistema" }];
const nomi = (testo: string) => filtraVoci(voci, testo).map((v) => v.nome);

describe("filtraVoci", () => {
  it("senza testo le mostra tutte", () => {
    expect(nomi("")).toEqual(["Stato", "Velocità di rete", "Sistema"]);
    expect(nomi("  ")).toHaveLength(3);
  });
  it("trova un pezzo del nome, senza badare a maiuscole, accenti e spazi attorno", () => {
    expect(nomi("STA")).toEqual(["Stato"]);
    expect(nomi(" velocita ")).toEqual(["Velocità di rete"]);
    expect(nomi("rete")).toEqual(["Velocità di rete"]);
  });
  it("se non c'è niente torna un elenco vuoto", () => {
    expect(nomi("xyz")).toEqual([]);
  });
});
