import Card from "./ui/Card";
import StatusBadge from "./StatusBadge";

const employees = [
  {
    id: 1,
    name: "Emmanuel Jason",
    department: "Engineering",
    position: "Frontend Developer",
    status: "Active",
    hireDate: "Jan 12, 2024",
  },
  {
    id: 2,
    name: "Sarah Wilson",
    department: "Marketing",
    position: "Content Strategist",
    status: "Active",
    hireDate: "Mar 18, 2023",
  },
  {
    id: 3,
    name: "David Lin",
    department: "Operations",
    position: "HR Officer",
    status: "On Leave",
    hireDate: "Jun 7, 2022",
  },
];

export default function EmployeeTable() {
  return (
    <Card>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
            <th>Hire Date</th>
          </tr>
        </thead>

        <tbody>

          {employees.map((employee) => (

            <tr key={employee.id}>

              <td>{employee.name}</td>

              <td>{employee.department}</td>

              <td>{employee.position}</td>

              <td>
                <StatusBadge status={employee.status} />
              </td>

              <td>{employee.hireDate}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </Card>
  );
}