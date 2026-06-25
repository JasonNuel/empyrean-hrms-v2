import AttendanceSummaryCard from "@/components/AttendanceSummaryCard";
import WeeklyAttendanceChart from "@/components/WeeklyAttendanceChart";
import AttendanceTable from "@/components/AttendanceTable";

export default function AttendancePage() {
  return (
    <div>

      <div className="page-header">

        <div>
          <h1>Attendance</h1>
          <p>Track employee attendance records</p>
        </div>

      </div>

      <div className="metrics-grid">

        <AttendanceSummaryCard
          label="Present Today"
          value={238}
        />

        <AttendanceSummaryCard
          label="Late Arrivals"
          value={11}
        />

        <AttendanceSummaryCard
          label="On Leave"
          value={9}
        />

      </div>

      <div style={{marginTop:"24px"}}>
        <WeeklyAttendanceChart />
      </div>

      <div style={{marginTop:"24px"}}>
        <AttendanceTable />
      </div>

    </div>
  );
}