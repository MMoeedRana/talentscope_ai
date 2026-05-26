"use client";

import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { AnalyticsData } from "@/services/analyticsService";
import { cn } from "@/lib/utils";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

type PropsType = {
  data: AnalyticsData["city_trends"];
  className?: string;
};

export function HiringActivityChart({ data, className }: PropsType) {
  const colors = ["#5750F1", "#0ABEF9"];
  const sortedData = [...data].sort((a, b) => b.count - a.count).slice(0, 10);
  const categories = sortedData.map((d) => d.city);
  const totalJobs = sortedData.map((d) => d.count);
  const activeTrends = totalJobs.map(count => Math.floor(count * 0.7)); 

  const options: ApexOptions = {
    colors: colors,
    chart: {
      type: "area",
      toolbar: { show: false },
      fontFamily: "Satoshi, sans-serif",
    },
    stroke: { curve: "smooth", width: [2.5, 2.5] },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.02,
        stops: [0, 90, 100],
      },
    },
    grid: {
      strokeDashArray: 5,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
      padding: { left: 10, right: 10 }
    },
    markers: {
      size: 4,
      strokeColors: "#fff",
      strokeWidth: 2,
      hover: { size: 6 }
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: "#64748B", fontSize: "11px" },
        rotate: -45,
        hideOverlappingLabels: true,
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#64748B", fontSize: "11px" },
      },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "right",
      fontFamily: "Satoshi, sans-serif",
      fontSize: "13px",
    },
  };

  return (
    <div className={cn("flex flex-col h-[480px] w-full rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark", className)}>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-dark dark:text-white">Hiring Overview</h2>
          <p className="text-sm text-gray-500">Analytics by Region</p>
        </div>
      </div>
      <div className="flex-grow w-full min-h-0">
        <Chart options={options} series={[{ name: "Total Jobs", data: totalJobs }, { name: "Active Trends", data: activeTrends }]} type="area" height="100%" />
      </div>
    </div>
  );
}