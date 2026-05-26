"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function PaymentsOverviewChart({ data }: { data: any }) {
  const options: ApexOptions = {
    legend: { show: false },
    colors: ["#5750F1", "#0ABEF9"],
    chart: {
      type: "area",
      toolbar: { show: false },
      fontFamily: "inherit",
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [0, 100]
      },
    },
    stroke: { curve: "smooth", width: 3 },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    grid: { strokeDashArray: 5 },
    dataLabels: { enabled: false },
  };

  return (
    <div className="h-[310px] w-full">
      <Chart 
        options={options} 
        series={[
          { name: "Received", data: data.received }, 
          { name: "Due", data: data.due }
        ]} 
        type="area" 
        height={310} 
      />
    </div>
  );
}