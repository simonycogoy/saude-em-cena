import { describe, expect, it } from "vitest";
import { CAMPAIGNS, DEFAULT_CAMPAIGN, findCampaign } from "./campaigns";

describe("Campanhas do mês", () => {
  it.each(["setembro", "outubro", "novembro"])("disponibiliza a campanha %s", (id) => {
    const c = findCampaign(id as "setembro" | "outubro" | "novembro");
    expect(c.label).toBeTruthy();
    expect(c.description).toBeTruthy();
    expect(c.swatch).toMatch(/^bg-campaign-/);
  });
  it("mantém três campanhas diferentes", () => {
    expect(new Set(CAMPAIGNS.map((c) => c.id)).size).toBe(3);
  });
  it("abre a página mostrando outubro rosa", () => {
    expect(findCampaign(DEFAULT_CAMPAIGN).label).toBe("Outubro Rosa");
  });
});
