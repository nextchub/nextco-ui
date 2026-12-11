import { describe, expect, it } from "vitest";
import { prossimoTema } from "./tema";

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
