"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { ApexOptions } from "apexcharts";
import { cn } from "@/lib/utils"; 

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

interface CampaignProps {
  data: any[];
  className?: string;
}

export function TopHiringLocation({ data, className }: CampaignProps) {
  const chartData = useMemo(() => {
    if (!data) return [];
    return data.slice(0, 10).map((c) => ({
      x: c.city || "Unknown",
      y: c.count
    }));
  }, [data]);

  const options: ApexOptions = {
    colors: ["#5750F1"],
    chart: {
      type: "area",
      toolbar: { show: false },
      fontFamily: "Satoshi, sans-serif",
      sparkline: { enabled: false },
    },
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90, 100]
      }
    },
    dataLabels: { enabled: false },
    xaxis: {
      type: "category",
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        rotate: -45,
        rotateAlways: true,
        style: { colors: "#64748B", fontSize: "12px" }
      }
    },
    yaxis: {
      labels: {
        style: { colors: "#64748B", fontSize: "12px" }
      }
    },
    grid: {
      strokeDashArray: 5,
      padding: { top: 0, right: 0, bottom: 0, left: 10 }
    },
  };

  return (
    <div className={cn(
      "flex h-[480px] w-full flex-col rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark",
      className
    )}>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-dark dark:text-white">City Trends</h2>
        <p className="text-sm font-medium text-body">Top hiring locations</p>
      </div>
      <div className="flex-grow w-full">
        <Chart 
          options={options} 
          series={[{ name: "Activity", data: chartData }]} 
          type="area" 
          height="100%" 
        />
      </div>
    </div>
  );
}