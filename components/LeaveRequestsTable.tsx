import Card from "./ui/Card";

const requests = [
  {
    employee: "Emmanuel Jason",
    type: "Annual Leave",
    dates: "Jun 25 - Jun 29",
    status: "Pending",
  },

  {
    employee: "Sarah Wilson",
    type: "Sick Leave",
    dates: "Jun 20 - Jun 21",
    status: "Approved",
  },

  {
    employee: "David Lin",
    type: "Casual Leave",
    dates: "Jun 27",
    status: "Pending",
  },
];

export default function LeaveRequestsTable() {
  return (
    <Card>

      <table>

        <thead>
          <tr>
            <th>Employee</th>
            <th>Type</th>
            <th>Dates</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>

        <tbody>

          {requests.map((request) => (

            <tr key={request.employee}>

              <td>{request.employee}</td>

              <td>{request.type}</td>

              <td>{request.dates}</td>

              <td>{request.status}</td>

              <td>

                <button className="approve-btn">
                  Approve
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Card>
  );
}