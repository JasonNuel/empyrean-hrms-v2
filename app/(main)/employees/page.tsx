import EmployeeTable from "@/components/EmployeeTable";
import SearchBar from "@/components/SearchBar";

export default function EmployeesPage() {
  return (
    <div>

      <div className="page-header">

        <div>
          <h1>Employees</h1>
          <p>Manage your workforce</p>
        </div>

        <button className="solid-btn">
          Add Employee
        </button>

      </div>

      <div className="employee-actions">

        <SearchBar placeholder="Search employees..." />

        <select className="department-filter">
        <option>All departments</option>
        <option>Engineering</option>
        <option>Marketing</option>
        <option>Operations</option>
    </select>

</div>

      <EmployeeTable />

    </div>
  );
}