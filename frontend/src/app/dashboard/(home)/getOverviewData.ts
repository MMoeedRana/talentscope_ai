import { fetchAnalytics } from "@/services/analyticsService";

export async function getOverviewData() {
  try {
    const analytics = await fetchAnalytics();
    
    // Sabse zyada jobs kis source se hain (Top Source)
    const topSource = analytics.source_distribution.reduce((prev, current) => 
      (prev.count > current.count) ? prev : current, 
      { source: "N/A", count: 0 }
    );

    return {
      jobs: {
        value: analytics.total_jobs,
        growthRate: 10.5, 
      },
      topSource: {
        name: topSource.source,
        count: topSource.count,
        growthRate: 5.2, // Static or dynamic
      },
      categories: {
        value: analytics.top_categories.length,
        growthRate: 1.5,
      },
      cities: {
        value: analytics.top_cities.length,
        growthRate: 0.8,
      },
    };
  } catch (error) {
    console.error("Error fetching overview data:", error);
    return {
      jobs: { value: 0, growthRate: 0 },
      topSource: { name: "N/A", count: 0, growthRate: 0 },
      categories: { value: 0, growthRate: 0 },
      cities: { value: 0, growthRate: 0 },
    };
  }
}