"use client";

import { standardFormat } from "@/lib/format-number";
import { cn } from "@/lib/utils";
import { fetchAnalytics } from "@/services/analyticsService";
import { PaymentsOverviewChart } from "./chart";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

type PropsType = {
  timeFrame?: string;
  className?: string;
};

export function PaymentsOverview({
  timeFrame = "monthly",
  className,
}: PropsType) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const analytics = await fetchAnalytics();

        console.log("Analytics for PaymentsOverview:", analytics);

        // Prepare salary trend data for chart
        const salaryTrends = analytics.salary_trends?.slice(0, 12) || [];
        
        console.log("Salary trends:", salaryTrends);

        // If no salary trends, use dummy months with average salary
        let chartData;
        if (salaryTrends.length > 0) {
          const monthlyData = salaryTrends.map((s: any) => ({
            category: s.category,
            salary_min: s.min_salary || 0,
            salary_max: s.max_salary || s.avg_salary,
            avg: s.avg_salary,
          }));

          chartData = {
            received: monthlyData.map((m) => Math.round(m.avg / 1000)),
            due: monthlyData.map(
              (m) => Math.round((m.salary_max - m.avg) / 1000) || 0,
            ),
          };
        } else {
          // Fallback: distribute average salary across months
          const avgSal = analytics.avg_salary || 0;
          chartData = {
            received: Array(12).fill(Math.round(avgSal / 1000 / 2)),
            due: Array(12).fill(Math.round(avgSal / 1000 / 2)),
          };
        }

        setData({
          ...chartData,
          totalAvg: analytics.avg_salary || 0,
          totalJobs: analytics.total_jobs || 0,
        });
      } catch (error) {
        console.error("Error loading analytics:", error);
        setError("Failed to load analytics data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (error) {
    return (
      <div
        className={cn(
          "grid gap-2 rounded-[10px] bg-white px-7.5 pb-6 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
          className,
        )}
      >
        <p className="text-red-500 font-medium">{error}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        className={cn(
          "flex min-h-[400px] items-center justify-center rounded-[10px] bg-white px-7.5 pb-6 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
          className,
        )}
      >
        <div className="flex items-center gap-2">
          <Loader2 className="animate-spin" size={20} />
          <span>Loading salary trends...</span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        className={cn(
          "grid gap-2 rounded-[10px] bg-white px-7.5 pb-6 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
          className,
        )}
      >
        <p className="text-red-500">No data available</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-2 rounded-[10px] bg-white px-7.5 pb-6 pt-7.5 shadow-1 dark:bg-gray-dark dark:shadow-card",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-body-2xlg font-bold text-dark dark:text-white">
          Salary Overview
        </h2>
      </div>

      <PaymentsOverviewChart data={data} />

      <dl className="grid divide-stroke text-center dark:divide-dark-3 sm:grid-cols-2 sm:divide-x [&>div]:flex [&>div]:flex-col-reverse [&>div]:gap-1">
        <div className="dark:border-dark-3 max-sm:mb-3 max-sm:border-b max-sm:pb-3">
          <dt className="text-xl font-bold text-dark dark:text-white">
            ${standardFormat(Math.round(data.totalAvg))}
          </dt>
          <dd className="font-medium dark:text-dark-6">Average Salary</dd>
        </div>

        <div>
          <dt className="text-xl font-bold text-dark dark:text-white">
            {standardFormat(data.totalJobs)}
          </dt>
          <dd className="font-medium dark:text-dark-6">Total Jobs</dd>
        </div>
      </dl>
    </div>
  );
}
