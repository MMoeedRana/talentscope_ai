"use client";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils"; 

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface SourceProps {
  data: any[];
  className?: string;
}

export function SourceDistribution({ data, className }: SourceProps) {
  const colors = ["#5750F1", "#0ABEF9", "#E961FF"];

  const options: ApexOptions = {
    colors: colors,
    chart: { 
      type: "bar", 
      toolbar: { show: false },
      fontFamily: "Satoshi, sans-serif",
    },
    plotOptions: {
      bar: {
        columnWidth: "40%",
        borderRadius: 4,
        distributed: true,
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: data.map((item) => item.source),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        style: { colors: "#64748B", fontSize: "12px" },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#64748B", fontSize: "12px" },
      },
    },
    grid: {
      strokeDashArray: 5,
      yaxis: { lines: { show: true } },
      padding: { top: 0, right: 0, bottom: 0, left: 10 }
    },
    legend: { show: false },
  };

  const series = [{ name: "Jobs", data: data.map((item) => item.count) }];

  return (
    <div className={cn(
      "flex h-[480px] w-full flex-col rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark",
      className
    )}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-dark dark:text-white">Jobs by Source</h2>
          <p className="text-sm font-medium text-body">Distribution of job postings</p>
        </div>
        <span className="text-xs font-medium text-green bg-green/10 px-2 py-1 rounded">
          Real-time
        </span>
      </div>

      <div className="flex-grow w-full">
        <Chart options={options} series={series} type="bar" height="100%" />
      </div>
    </div>
  );
}