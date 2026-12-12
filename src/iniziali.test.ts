import { describe, expect, it } from "vitest";
import { iniziali } from "./iniziali";

describe("iniziali", () => {
  it("prende al massimo due iniziali maiuscole e ignora gli spazi in più", () => {
    expect(iniziali("Mario")).toBe("M");
    expect(iniziali(" Anna  maria Rossi ")).toBe("AM");
    expect(iniziali("")).toBe("");
  });
});
