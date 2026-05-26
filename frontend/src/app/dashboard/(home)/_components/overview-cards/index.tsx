import { compactFormat } from "@/lib/format-number";
import { getOverviewData } from "../../getOverviewData";
import { OverviewCard } from "./card";
import * as icons from "./icons";

export async function OverviewCardsGroup() {
  const data = await getOverviewData();

  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 2xl:gap-7.5">
      {/* 1. Total Jobs Scraped */}
      <OverviewCard
        label="Total Jobs Scraped"
        data={{
          ...data.jobs,
          value: compactFormat(data.jobs.value),
        }}
        Icon={icons.Views} 
      />

      {/* 2. Top Job Source (Replacing Salary) */}
      <OverviewCard
        label={`Top Source: ${data.topSource.name}`}
        data={{
          growthRate: data.topSource.growthRate,
          value: compactFormat(data.topSource.count),
        }}
        Icon={icons.Profit} // Keeping the orange icon for visual consistency
      />

      {/* 3. Active Categories */}
      <OverviewCard
        label="Job Categories"
        data={{
          ...data.categories,
          value: compactFormat(data.categories.value),
        }}
        Icon={icons.Product}
      />

      {/* 4. Active Cities */}
      <OverviewCard
        label="Active Cities"
        data={{
          ...data.cities,
          value: compactFormat(data.cities.value),
        }}
        Icon={icons.Users}
      />
    </div>
  );
}