"use client";

import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { SalaryTrend } from "@/services/analyticsService";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function SalaryTrendsChart({ data }: { data: SalaryTrend[] }) {
  const options: ApexOptions = {
    colors: ["#5750F1", "#0ABEF9"],
    chart: {
      type: "bar",
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    plotOptions: {
      bar: {
        horizontal: false,
        borderRadius: 6,
        columnWidth: "35%",
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    grid: {
      strokeDashArray: 5,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    xaxis: {
      categories: data.map((d) => d.category),
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontWeight: 500,
      fontSize: "14px",
      markers: { size: 9, shape: "circle" },
    },
    fill: { opacity: 1 },
    tooltip: {
      y: {
        formatter: (val) => `PKR ${val.toLocaleString()}`,
      },
    },
  };

  const series = [
    {
      name: "Avg Salary",
      data: data.map((d) => Math.round(d.avg_salary)),
    },
    {
      name: "Max Salary",
      data: data.map((d) => Math.round(d.max_salary || 0)),
    },
  ];

  return (
    <div className="-ml-3.5 mt-3">
      <Chart options={options} series={series} type="bar" height={370} />
    </div>
  );
}