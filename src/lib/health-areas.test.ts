import { describe, expect, it } from "vitest";
import { HEALTH_AREAS, findHealthArea } from "./health-areas";

describe("Áreas de cuidado", () => {
  it.each(["mulher", "reprodutiva", "pre-natal", "nutricao", "odontologia", "medico", "vacinacao", "crianca"])("disponibiliza a área %s", (id) => {
    expect(findHealthArea(id)?.topics.length).toBeGreaterThan(0);
  });
  it("inclui vacinação para todos os públicos", () => {
    expect(findHealthArea("vacinacao")?.topics).toEqual(["Crianças e adolescentes", "Adultos e idosos", "Gestantes", "Públicos especiais"]);
  });
  it("mantém oito destinos diferentes", () => {
    expect(new Set(HEALTH_AREAS.map((area) => area.id)).size).toBe(8);
  });
});