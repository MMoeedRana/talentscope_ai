"use client";

import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function SourceDonutDistribution({ data, className }: { data: any[], className?: string }) {
  const chartOptions: ApexOptions = {
    chart: { 
      type: "donut", 
      fontFamily: "Satoshi, sans-serif" 
    },
    colors: ["#5750F1", "#0ABEF9", "#E961FF", "#F2994A"], 
    labels: data.map((item) => item.source || item.name),
    legend: { 
      position: "bottom", 
      fontFamily: "Satoshi, sans-serif",
      fontSize: "13px",
      itemMargin: { horizontal: 10, vertical: 5 }
    },
    plotOptions: {
      pie: {
        donut: {
          size: "78%",
          labels: {
            show: true,
            total: { 
              show: true, 
              label: "Total Jobs", 
              fontSize: "14px",
              color: "#64748B",
              fontWeight: 500
            },
            value: {
              show: true,
              fontSize: "24px",
              fontWeight: "bold",
              color: "#1C2434",
            }
          },
        },
      },
    },
    dataLabels: { enabled: false },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 320
          },
          legend: {
            position: "bottom"
          }
        }
      }
    ]
  };

  const series = data.map((item) => item.count || item.amount);

  return (
    <div className={cn("flex flex-col h-[480px] w-full rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark justify-between", className)}>
      <h2 className="text-xl font-bold text-dark dark:text-white mb-2">Source Distribution</h2>
      <div className="flex-grow w-full flex items-center justify-center min-h-0">
        <Chart options={chartOptions} series={series} type="donut" width="100%" height="100%" />
      </div>
    </div>
  );
}