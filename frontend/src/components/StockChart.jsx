import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

function StockChart({
  labels,
  prices,
  isPositive,
  chartRef,
  symbol
}) {

  const color = isPositive ? "#10b981" : "#ef4444";

  const data = {
    labels,

    datasets: [
      {
        label: symbol,
        data: prices,
        borderColor: color,

        backgroundColor: (context) => {
          const { ctx, chartArea } = context.chart;

          if (!chartArea) return "transparent";

          const gradient = ctx.createLinearGradient(
            0,
            chartArea.top,
            0,
            chartArea.bottom
          );

          gradient.addColorStop(
            0,
            isPositive
              ? "rgba(16,185,129,0.35)"
              : "rgba(239,68,68,0.35)"
          );

          gradient.addColorStop(1, "rgba(0,0,0,0)");

          return gradient;
        },

        borderWidth: 2,
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: color,
        pointHoverBorderColor: "#ffffff",
        pointHoverBorderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    animation: {
      duration: 600,
      easing: "easeOutQuart"
    },

    interaction: {
      mode: "index",
      intersect: false
    },

    plugins: {
      legend: {
        display: false
      },

      tooltip: {
        backgroundColor: "#27272a",
        titleColor: "#a1a1aa",
        bodyColor: "#ffffff",
        borderColor: "#3f3f46",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 10,
        displayColors: false,

        callbacks: {
          label: (context) => {
            return `₹${context.parsed.y.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}`;
          }
        }
      }
    },

    scales: {
      x: {
        grid: {
          display: false
        },

        ticks: {
          color: "#a1a1aa"
        }
      },

      y: {
        position: "right",

        grid: {
          color: "#27272a"
        },

        ticks: {
          color: "#a1a1aa",
          callback: (value) =>
            `₹${value.toLocaleString("en-IN")}`
        }
      }
    }
  };

  return (
    <div className="h-80 w-full">
      <Line
        ref={chartRef}
        data={data}
        options={options}
      />
    </div>
  );
}

export default StockChart;