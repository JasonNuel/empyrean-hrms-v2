import PayrollCard from "@/components/PayrollCard";
import PayrollProgress from "@/components/PayrollProgress";
import PayrollTable from "@/components/PayrollTable";

export default function PayrollPage() {
  return (
    <div>

      <div className="page-header">

        <div>
          <h1>Payroll</h1>
          <p>Manage employee payroll</p>
        </div>

        <button className="solid-btn">
          Run Payroll
        </button>

      </div>

      <div className="metrics-grid">

        <PayrollCard
          title="Gross Payroll"
          value="₦42.5M"
        />

        <PayrollCard
          title="Deductions"
          value="₦5.4M"
        />

        <PayrollCard
          title="Net Payroll"
          value="₦37.1M"
        />

        <PayrollCard
          title="Next Payroll"
          value="4 Days"
        />

      </div>

      <div style={{marginTop:"24px"}}>
        <PayrollProgress />
      </div>

      <div style={{marginTop:"24px"}}>
        <PayrollTable />
      </div>

    </div>
  );
}