"use client";

import Card from "./ui/Card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
} from "recharts";

const data = [
  { day: "Mon", present: 92 },
  { day: "Tue", present: 96 },
  { day: "Wed", present: 88 },
  { day: "Thu", present: 100 },
  { day: "Fri", present: 72 },
];

export default function AttendanceChart() {
  return (
    <Card>

      <div className="chart-header">
        <h2>Attendance this week</h2>
        <span>Mon–Fri</span>
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <Bar
            dataKey="present"
            radius={[5, 5, 0, 0]}
            fill="#8B2431"
          />
        </BarChart>
      </ResponsiveContainer>

    </Card>
  );
}