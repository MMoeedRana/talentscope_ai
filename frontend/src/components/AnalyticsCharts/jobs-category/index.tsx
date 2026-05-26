"use client";

import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useMemo } from "react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function JobsByCategory({ data }: { data: any[] }) {
  const chartData = useMemo(() => {
    const dataLimit = data?.slice(0, 10) || [];
    return {
      categories: dataLimit.map((c) => String(c.name)),
      data: dataLimit.map((c) => Number(c.count)),
    };
  }, [data]);

  const options: ApexOptions = {
    colors: ["#5750F1"],
    chart: { 
      type: "bar", 
      toolbar: { show: false },
      fontFamily: "Satoshi, sans-serif",
    },
    plotOptions: {
      bar: { borderRadius: 4, columnWidth: "35%", distributed: false },
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: chartData.categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        rotate: -45,
        rotateAlways: false,
        hideOverlappingLabels: true,
        style: { colors: "#64748B", fontSize: "11px" },
      },
    },
    yaxis: {
      labels: { style: { colors: "#64748B" } },
    },
    grid: {
      strokeDashArray: 5,
      yaxis: { lines: { show: true } },
    },
    fill: { opacity: 1 },
  };

  return (
    <div className="rounded-[10px] bg-white p-6 shadow-1 dark:bg-gray-dark h-[450px] sm:h-[480px] flex flex-col">
      <h2 className="mb-4 text-xl font-bold text-dark dark:text-white">Jobs by Category</h2>
      <div className="flex-grow w-full min-h-0">
        <Chart options={options} series={[{ name: "Jobs", data: chartData.data }]} type="bar" height="100%" />
      </div>
    </div>
  );
}