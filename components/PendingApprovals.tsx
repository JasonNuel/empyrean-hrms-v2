import Card from "./ui/Card";

const approvals = [
  {
    employee: "Amaka Obi",
    request: "Annual leave · 3 days",
    date: "Jun 24–26",
  },

  {
    employee: "David Lin",
    request: "Expense claim · $240",
    date: "Jun 18",
  },

  {
    employee: "Priya Shah",
    request: "Remote work request",
    date: "Jun 22",
  },
];

export default function PendingApprovals() {
  return (
    <Card>

      <div className="table-header">
        <h2>Pending approvals</h2>

        <span>View all</span>
      </div>

      <table>

        <thead>
          <tr>
            <th>Employee</th>
            <th>Request</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>

        <tbody>

          {approvals.map((item) => (
            <tr key={item.employee}>

              <td>{item.employee}</td>

              <td>{item.request}</td>

              <td>{item.date}</td>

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