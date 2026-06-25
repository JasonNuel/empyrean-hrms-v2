import LeaveBalanceCard from "@/components/LeaveBalanceCard";
import LeaveRequestsTable from "@/components/LeaveRequestsTable";

export default function LeavePage() {
  return (
    <div>

      <div className="page-header">

        <div>

          <h1>Leave Management</h1>

          <p>
            Manage employee leave requests
          </p>

        </div>

        <button className="solid-btn">
          Request Leave
        </button>

      </div>

      <div className="metrics-grid">

        <LeaveBalanceCard
          title="Annual Leave"
          days={15}
        />

        <LeaveBalanceCard
          title="Sick Leave"
          days={7}
        />

        <LeaveBalanceCard
          title="Casual Leave"
          days={3}
        />

      </div>

      <div style={{ marginTop: "24px" }}>
        <LeaveRequestsTable />
      </div>

    </div>
  );
}