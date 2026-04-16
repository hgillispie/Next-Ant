"use client";

import React, { useEffect, useRef } from "react";
import ApexCharts from "apexcharts";

interface ApexChartProps {
  options: ApexCharts.ApexOptions;
  series: ApexCharts.ApexOptions["series"];
  type: string;
  height?: number | string;
  width?: number | string;
}

export default function ApexChart({ options, series, type, height = 350, width = "100%" }: ApexChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<ApexCharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const merged: ApexCharts.ApexOptions = {
      ...options,
      chart: {
        ...options.chart,
        type: type as "line" | "area" | "bar" | "donut",
        height,
        width,
      },
      series,
    };

    instanceRef.current = new ApexCharts(chartRef.current, merged);
    instanceRef.current.render();

    return () => {
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, [options, series, type, height, width]);

  return <div ref={chartRef} />;
}
