"use client";

import Card from "./ui/Card";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", count: 240 },
  { day: "Tue", count: 244 },
  { day: "Wed", count: 238 },
  { day: "Thu", count: 246 },
  { day: "Fri", count: 235 },
];

export default function WeeklyAttendanceChart() {
  return (
    <Card>

      <div className="chart-header">
        <h2>Weekly Attendance</h2>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="day" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="count"
            stroke="#7A1F2B"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </Card>
  );
}