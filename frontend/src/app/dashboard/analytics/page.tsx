import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { JobsByCategory } from "@/components/AnalyticsCharts/jobs-category";
import { HiringActivityChart } from "@/components/AnalyticsCharts/hiring-activity-chart";
import { SourceDistribution } from "@/components/AnalyticsCharts/source-distribution";
import { TopHiringLocation } from "@/components/AnalyticsCharts/top-hiring-location";
import { SourceDonutDistribution } from "@/components/AnalyticsCharts/source-donut-distribution";
import { fetchAnalytics } from "@/services/analyticsService";

export default async function AnalyticsPage() {
  const analyticsData = await fetchAnalytics();

  return (
    <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
      <Breadcrumb pageName="Analytics Dashboard" />

      <div className="flex flex-col gap-6">
        {/* Top Section */}
        <div className="w-full">
          <JobsByCategory data={analyticsData?.top_categories || []} />
        </div>

        {/* Middle Row - Forced Equal Height & Responsive Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="col-span-1 xl:col-span-7 flex">
            <HiringActivityChart
              data={analyticsData?.city_trends || []}
              className="w-full"
            />
          </div>
          <div className="col-span-1 xl:col-span-5 flex">
            <SourceDistribution
              data={analyticsData?.source_distribution || []}
              className="w-full"
            />
          </div>
        </div>

        {/* Bottom Row - Forced Equal Height & Responsive Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
          <div className="col-span-1 xl:col-span-7 flex">
            <TopHiringLocation
              data={analyticsData?.city_trends || []}
              className="w-full"
            />
          </div>
          <div className="col-span-1 xl:col-span-5 flex">
            <SourceDonutDistribution
              data={analyticsData?.source_distribution || []}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}