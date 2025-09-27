import { Bar } from "react-chartjs-2";

export function QueryChart({ query, chartData, chartOptions }: any) {
  return (
    <div className="mt-4">
      <Bar options={chartOptions} data={chartData} />
    </div>
  );
}
