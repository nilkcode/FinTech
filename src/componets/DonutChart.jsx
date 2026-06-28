import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const DonutChart = ({ data, centerValue }) => {
  const defaultData = {
    labels: ["Completed", "Pending", "Overdue"],
    datasets: [
      {
        data: [60, 255, 1565],
        backgroundColor: ["#83C8D8", "#277C72", "#F0CDAB", "#625F70"],
        hoverBackgroundColor: ["#83C8D8", "#277C72", "#F0CDAB", "#625F70"],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    cutout: "75%",
    elements: {
      arc: {
        borderWidth: 0,
        borderColor: "transparent",
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  // determine center value: use prop if provided, otherwise sum first dataset
  const usedData = data || defaultData;
  const total =
    centerValue ??
    (usedData.datasets && usedData.datasets[0]
      ? usedData.datasets[0].data.reduce((s, v) => s + (Number(v) || 0), 0)
      : 0);

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

  return (
    <div className="relative w-full min-h-56">
      <Doughnut data={usedData} options={options} />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-black dark:text-white! text-4xl! font-semibold">
          {formatter.format(total)}
        </span>
        <span className="text-neutral-500 dark:text-white/85! text-lg! font-semibold">
          of $923 limit
        </span>
      </div>
    </div>
  );
};

export default DonutChart;
