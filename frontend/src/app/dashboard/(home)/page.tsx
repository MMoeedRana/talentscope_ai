import { fetchAnalytics } from "@/services/analyticsService";
import TopCompaniesPreview from "@/components/Company/TopCompaniesPreview";
import JobsMap from "@/components/Map/JobsMap";
import MarketInsights from "@/components/Insights/MarketInsights";
import { LatestJobsPostings } from "@/components/JobsTables/latest-job-postings";
import { OverviewCardsGroup } from "./_components/overview-cards";
import AIChatWidget from "@/components/AI/AIChatWidget";

export default async function Home() {
  const analytics = await fetchAnalytics();

  return (
    <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10 space-y-6">

      {/* Overview Cards */}
      <OverviewCardsGroup />

      {/* Insights + Companies */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-6">
          <MarketInsights data={analytics} />
        </div>

        <div className="col-span-12 xl:col-span-6">
          <TopCompaniesPreview data={analytics.top_companies} />
        </div>
      </div>

      {/* Map Section */}
      <div className="rounded-2xl border bg-white dark:bg-gray-900 p-4 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">🌍 Jobs by City</h2>
        <JobsMap data={analytics.city_trends} />
      </div>

      {/* Jobs Table */}
      <LatestJobsPostings />

      <AIChatWidget />
    </div>
  );
}