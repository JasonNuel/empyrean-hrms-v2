import Card from "./ui/Card";

const departments = [
  { name: "Engineering", count: 94 },
  { name: "Sales", count: 58 },
  { name: "Marketing", count: 31 },
  { name: "Operations", count: 40 },
];

export default function DepartmentBreakdown() {
  return (
    <Card>

      <h2>Headcount by department</h2>

      <div className="department-list">

        {departments.map((dept) => (
          <div key={dept.name}>

            <div className="department-row">

              <span>{dept.name}</span>

              <span>{dept.count}</span>

            </div>

            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: `${dept.count}%`,
                }}
              />

            </div>

          </div>
        ))}

      </div>

    </Card>
  );
}