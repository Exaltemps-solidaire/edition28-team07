import { expect, test } from "@playwright/test";

// Démo du cas passant, de bout en bout. Chaque itération ajoute ses étapes (test.step).
test("Démo : le cas passant", async ({ page }) => {
  await test.step("J'ouvre l'application", async () => {
    await page.goto("/");
    await expect(page.locator("body")).toBeVisible();
  });

  await test.step("Je vois le tableau des mécènes, trié par effectif décroissant", async () => {
    const lignes = page.locator("table tbody tr");
    await expect(lignes.first()).toContainText("Aquabat Industries");
  });

  await test.step("Je change de rôle dans l'en-tête", async () => {
    await page.getByRole("combobox").selectOption("Le fondateur");
    await expect(page.getByRole("combobox")).toHaveValue("Le fondateur");
  });
});
