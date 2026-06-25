import MetricCard from "@/components/MetricCard";
import AttendanceChart from "@/components/AttendanceChart";
import DepartmentBreakdown from "@/components/DepartmentBreakdown";
import PendingApprovals from "@/components/PendingApprovals";

export default function DashboardPage() {
  return (
    <div>

      <div className="dashboard-header">

        <div>

          <h1>
            Good morning, Emmanuel
          </h1>

          <p>
            Thursday, June 19 · Okoye Holdings
          </p>

        </div>

        <button className="outline-btn">
          Export report
        </button>

      </div>

      <div className="metrics-grid">

        <MetricCard
          label="Headcount"
          value={248}
          subtext="4 this month"
        />

        <MetricCard
          label="On leave today"
          value={9}
          subtext="3.6% of staff"
        />

        <MetricCard
          label="Open roles"
          value={6}
          subtext="34 active candidates"
        />

        <MetricCard
          label="Payroll due"
          value="4 days"
          subtext="$412,300 gross"
        />

      </div>

      <div className="middle-grid">

        <AttendanceChart />

        <DepartmentBreakdown />

      </div>

        <PendingApprovals />

    </div>
  );
}