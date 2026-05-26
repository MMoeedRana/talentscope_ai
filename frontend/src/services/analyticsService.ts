import { apiClient } from "./api";

export interface CategoryData {
  category: string;
  count: number;
  percentage?: number;
}

export interface CityData {
  city: string;
  count: number;
  percentage?: number;
}

export interface SourceData {
  source: string;
  count: number;
  percentage?: number;
}

export interface SalaryTrend {
  category: string;
  avg_salary: number;
  min_salary?: number;
  max_salary?: number;
}

export interface SourceComparison {
  source: string;
  count: number;
  avg_salary: number;
}

export interface CityTrend {
  city: string;
  count: number;
  avg_salary: number;
}

export interface CompanyData {
  name: string;
  count: number;
  industry?: string;
}

export interface AnalyticsData {
  total_jobs: number;
  avg_salary: number;
  top_categories: CategoryData[];
  top_cities: CityData[];
  source_distribution: SourceData[];
  salary_trends: SalaryTrend[];
  source_comparison: SourceComparison[];
  city_trends: CityTrend[];
  top_companies: CompanyData[];
}

// Fetch dashboard analytics
export async function fetchAnalytics(): Promise<AnalyticsData> {
  try {
    const response = await apiClient.get<AnalyticsData>("/api/analytics/dashboard");
    return response.data;
  } catch (error) {
    console.error("Error fetching analytics:", error);
    // Fallback data return karein taake UI empty charts dikhaye, crash na ho
    return {
      total_jobs: 0,
      avg_salary: 0,
      top_categories: [],
      top_cities: [],
      source_distribution: [],
      salary_trends: [],
      source_comparison: [],
      city_trends: [],
      top_companies: [],
    };
  }
}