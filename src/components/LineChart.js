import React from "react";
import { Line } from "react-chartjs-2";

const LineChart = ({ data }) => {
  // Ensure data is an array before using .map()
  if (!Array.isArray(data)) {
    return <div>No data available.</div>;
  }

  // Extract x-axis timestamps and y-axis values from data
  const timestamps = data.map((entry) => new Date(entry.RecordDateUTC));
  const values = data.map((entry) => entry.lastReading);

  const chartData = {
    labels: timestamps,
    datasets: [
      {
        label: "Readings",
        data: values,
        borderColor: "blue",
        fill: false,
      },
    ],
  };

  const options = {
    scales: {
      x: {
        type: "time",
        time: {
          unit: "day",
          displayFormats: {
            day: "MMM DD",
          },
        },
      },
      y: {
        // Other y-axis options if needed
      },
    },
  };

  return (
    <div>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default LineChart;
