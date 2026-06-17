"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { DropoffStep } from "@/types";

interface Props {
  data: DropoffStep[];
}

export default function DropoffChart({ data }: Props) {
  const chartData = data.map((d) => ({
    page: d.page,
    dropoff_rate: parseFloat((d.dropoff_rate * 100).toFixed(1)),
    entered: d.entered,
    exited: d.exited,
  }));

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="page" angle={-35} textAnchor="end" tick={{ fontSize: 12 }} />
        <YAxis unit="%" />
        <Tooltip
          formatter={(value, name) => {
            if (name === "dropoff_rate") return [`${Number(value)}%`, "Drop-off Rate"];
            return [Number(value), String(name)];
          }}
        />
        <Bar dataKey="dropoff_rate" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell
              key={index}
              fill={entry.dropoff_rate > 50 ? "#ef4444" : entry.dropoff_rate > 25 ? "#f97316" : "#22c55e"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
