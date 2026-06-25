export default function AddEmployeePage() {
  return (
    <div>

      <div className="page-header">
        <div>
          <h1>Add Employee</h1>
          <p>Create a new employee record</p>
        </div>
      </div>

      <div className="employee-form">

        <input placeholder="Full name"/>
        <input placeholder="Email"/>
        <input placeholder="Phone"/>

        <select>
          <option>Department</option>
        </select>

        <input placeholder="Position"/>

        <input type="date"/>

        <input placeholder="Salary"/>

        <button className="solid-btn">
          Save Employee
        </button>

      </div>

    </div>
  );
}