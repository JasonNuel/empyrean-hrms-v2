import Card from "./ui/Card";
import StatusBadge from "./StatusBadge";

const goals = [
  {
    employee: "Emmanuel Jason",
    goal: "Finish React training",
    status: "Completed",
  },

  {
    employee: "Sarah Wilson",
    goal: "Improve onboarding process",
    status: "In Progress",
  },

  {
    employee: "David Lin",
    goal: "Reduce absenteeism",
    status: "Completed",
  },
];

export default function GoalsTable() {
  return (
    <Card>

      <h2>Employee Goals</h2>

      <table>

        <thead>
          <tr>
            <th>Employee</th>
            <th>Goal</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {goals.map((goal) => (

            <tr key={goal.employee}>

              <td>{goal.employee}</td>

              <td>{goal.goal}</td>

              <td>

                <StatusBadge status={goal.status} />

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Card>
  );
}