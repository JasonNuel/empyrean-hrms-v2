import Card from "./ui/Card";
import StatusBadge from "./StatusBadge";

const records = [
  {
    name: "Emmanuel Jason",
    in: "08:05 AM",
    out: "05:00 PM",
    status: "Present",
  },
  {
    name: "Sarah Wilson",
    in: "08:30 AM",
    out: "05:00 PM",
    status: "Late",
  },
  {
    name: "David Lin",
    in: "-",
    out: "-",
    status: "On Leave",
  },
];

export default function AttendanceTable() {
  return (
    <Card>

      <table>

        <thead>
          <tr>
            <th>Employee</th>
            <th>Check In</th>
            <th>Check Out</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {records.map((record) => (

            <tr key={record.name}>

              <td>{record.name}</td>

              <td>{record.in}</td>

              <td>{record.out}</td>

              <td>
                <StatusBadge status={record.status}/>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Card>
  );
}