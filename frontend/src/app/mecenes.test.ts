import { describe, expect, it } from "vitest";
import { parEffectifDecroissant, type Mecene } from "./mecenes";

describe("parEffectifDecroissant", () => {
  it("trie les mécènes par effectif décroissant", () => {
    const mecenes: Mecene[] = [
      { id: "a", nom: "A", secteur: "X", effectif: 100 },
      { id: "b", nom: "B", secteur: "X", effectif: 600 },
      { id: "c", nom: "C", secteur: "X", effectif: 300 },
    ];

    expect(parEffectifDecroissant(mecenes).map((m) => m.id)).toEqual(["b", "c", "a"]);
  });

  it("ne modifie pas le tableau d'origine", () => {
    const mecenes: Mecene[] = [
      { id: "a", nom: "A", secteur: "X", effectif: 100 },
      { id: "b", nom: "B", secteur: "X", effectif: 600 },
    ];

    parEffectifDecroissant(mecenes);

    expect(mecenes.map((m) => m.id)).toEqual(["a", "b"]);
  });
});
