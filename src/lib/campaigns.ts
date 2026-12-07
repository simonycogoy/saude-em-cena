/*
 * Campanhas do mês. Browser-safe: só strings e classes de tokens definidos em
 * src/styles.css — nenhuma cor hardcoded aqui.
 */
export type CampaignId = "setembro" | "outubro" | "novembro";

export type Campaign = {
  id: CampaignId;
  label: string;
  description: string;
  /** classe de token de cor, ex.: bg-campaign-outubro */
  swatch: string;
};

const CATALOG: Record<CampaignId, Campaign> = {
  setembro: {
    id: "setembro",
    label: "Setembro Amarelo",
    description: "Prevenção ao suicídio e cuidado com a saúde emocional",
    swatch: "bg-campaign-setembro",
  },
  outubro: {
    id: "outubro",
    label: "Outubro Rosa",
    description: "Conscientização sobre o câncer de mama",
    swatch: "bg-campaign-outubro",
  },
  novembro: {
    id: "novembro",
    label: "Novembro Azul",
    description: "Cuidados com a saúde do homem",
    swatch: "bg-campaign-novembro",
  },
};

export const CAMPAIGNS: Campaign[] = [CATALOG.setembro, CATALOG.outubro, CATALOG.novembro];

export const DEFAULT_CAMPAIGN: CampaignId = "outubro";

export function findCampaign(id: CampaignId): Campaign {
  return CATALOG[id];
}
