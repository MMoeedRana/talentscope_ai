"use client";

import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

type PropsType = {
  data: {
    channelA: { x: string; y: number }[];
    channelB: { x: string; y: number }[];
  };
};

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export function CampaignVisitorsChart({ data }: PropsType) {
  const options: ApexOptions = {
    colors: ["#5750F1", "#0ABEF9"],
    chart: {
      fontFamily: "Satoshi, sans-serif",
      type: "area", 
      height: 250,
      toolbar: { show: false },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 90, 100],
      },
    },
    dataLabels: { enabled: false },
    xaxis: {
      axisBorder: { show: false },
      axisTicks: { show: false },
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    },
    legend: { show: false },
    grid: {
      strokeDashArray: 7,
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
  };

  return (
    <div className="-ml-4 h-[250px] w-full">
      <Chart
        options={options}
        series={[
          { name: "Channel A", data: data.channelA },
          { name: "Channel B", data: data.channelB },
        ]}
        type="area"
        height={250}
      />
    </div>
  );
}