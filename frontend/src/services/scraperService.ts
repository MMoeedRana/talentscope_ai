import { apiClient } from "./api";

export interface ScraperStatusResponse {
  running: boolean;
  total_found: number;
  saved: number;
}

export const scraperService = {

  fetchScraperCategories: async (): Promise<string[]> => {
    const response = await apiClient.get<string[]>("/api/jobs/categories");
    return response.data;
  },

  triggerScraper: async (category: string): Promise<void> => {
    await apiClient.post("/api/jobs/scrape", { category });
  },

  getScraperStatus: async (): Promise<ScraperStatusResponse> => {
    const response = await apiClient.get<ScraperStatusResponse>("/api/jobs/scrape-status");
    return response.data;
  },
};