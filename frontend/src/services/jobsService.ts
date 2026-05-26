import { apiClient } from "./api";

export interface Job {
  id: number;
  title: string;
  company?: string;
  location?: string;
  city?: string;
  salary?: string;
  salary_min?: number;
  salary_max?: number;
  source: string;
  category: string;
  description?: string;
  url?: string;
  scraped_at: string;
}

export interface JobsResponse {
  total: number;
  page: number;
  per_page: number;
  jobs: Job[];
}

export interface JobFilters {
  page?: number;
  per_page?: number;
  category?: string;
  city?: string;
  source?: string;
  search?: string;
}

// Fetch jobs with filters, pagination, and search
export async function fetchJobs(filters: JobFilters): Promise<JobsResponse> {
  try {
    const response = await apiClient.get<JobsResponse>("/api/jobs", {
      params: {
        page: filters.page || 1,
        per_page: filters.per_page || 20,
        ...(filters.category && { category: filters.category }),
        ...(filters.city && { city: filters.city }),
        ...(filters.source && { source: filters.source }),
        ...(filters.search && { search: filters.search }),
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw error;
  }
}

// Get available job categories
export async function getCategories(): Promise<string[]> {
  try {
    const response = await apiClient.get<string[]>("/api/jobs/categories");
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

// Get available job sources
export async function getSources(): Promise<string[]> {
  try {
    const response = await apiClient.get<string[]>("/api/jobs/sources");
    return response.data;
  } catch (error) {
    console.error("Error fetching sources:", error);
    throw error;
  }
}

// Get available cities
export async function getCities(): Promise<string[]> {
  try {
    const response = await apiClient.get<string[]>("/api/jobs/cities");
    return response.data;
  } catch (error) {
    console.error("Error fetching cities:", error);
    throw error;
  }
}

// Scrape jobs from sources
// export async function scrapeJobs(
//   categories?: string[],
// ): Promise<{ message: string; total: number }> {
//   try {
//     const response = await apiClient.post<{ message: string; total: number }>(
//       "/api/jobs/scrape",
//       null,
//       {
//         params: categories ? { categories } : undefined,
//       },
//     );
//     return response.data;
//   } catch (error) {
//     console.error("Error scraping jobs:", error);
//     throw error;
//   }
// }

export async function scrapeJobs(
  categories?: string[],
): Promise<{ message: string; total: number }> {
  try {
    // Agar category hai toh query string manually bana lein
    let url = "/api/jobs/scrape";
    if (categories && categories.length > 0) {
      const params = new URLSearchParams();
      categories.forEach(cat => params.append("categories", cat));
      url += `?${params.toString()}`;
    }

    const response = await apiClient.post<{ message: string; total: number }>(url);
    return response.data;
  } catch (error) {
    console.error("Error scraping jobs:", error);
    throw error;
  }
}

// Delete a specific job entry by ID
export async function deleteJob(jobId: number): Promise<{ status: string; message: string }> {
  try {
    const response = await apiClient.delete<{ status: string; message: string }>(`/api/jobs/${jobId}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting job with ID ${jobId}:`, error);
    throw error;
  }
}
