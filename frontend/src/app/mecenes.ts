// Données fictives : aucune entreprise ni personne réelle (règle de l'association).
export type Mecene = {
  id: string;
  nom: string;
  secteur: string;
  effectif: number;
};

export const roles = ["La trésorière", "Le fondateur", "Le bénévole du CA"] as const;
export type Role = (typeof roles)[number];

export const mecenesFictifs: Mecene[] = [
  { id: "aquabat", nom: "Aquabat Industries", secteur: "BTP", effectif: 620 },
  { id: "solaxia", nom: "Solaxia Énergie", secteur: "Énergie", effectif: 540 },
  { id: "provence-robotique", nom: "Provence Robotique", secteur: "Industrie", effectif: 410 },
  { id: "aix-logistique", nom: "Aix Logistique Services", secteur: "Transport", effectif: 310 },
  { id: "mediterra-tech", nom: "Mediterra Tech", secteur: "Numérique", effectif: 190 },
  { id: "calanques-agro", nom: "Calanques Agro", secteur: "Agroalimentaire", effectif: 95 },
];

export function parEffectifDecroissant(mecenes: Mecene[]): Mecene[] {
  return [...mecenes].sort((a, b) => b.effectif - a.effectif);
}

export function effectifMinimum(mecenes: Mecene[], seuil: number): Mecene[] {
  return mecenes.filter((m) => m.effectif >= seuil);
}
