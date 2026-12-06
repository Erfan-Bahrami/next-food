
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jun", revenue: 8500 },
  { month: "May", revenue: 6800 },
  { month: "Apr", revenue: 7400 },
  { month: "Mar", revenue: 5200 },
  { month: "Feb", revenue: 6000 },
  { month: "Jan", revenue: 4300 },
];

const SalesChart = () => {
  return (
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 10, left: 10, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id="salesGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#2863ed" />
              <stop offset="100%" stopColor="#117c70" />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#64748b", fontSize: 14, fontWeight: 600 }}
          />

          <YAxis hide />

          <Tooltip />

          <Bar
            dataKey="revenue"
            fill="url(#salesGradient)"
            radius={[12, 12, 0, 0]}
            barSize={190}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesChart;
