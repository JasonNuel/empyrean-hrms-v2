import Card from "./ui/Card";

type Props = {
  label: string;
  value: number;
};

export default function AttendanceSummaryCard({
  label,
  value,
}: Props) {
  return (
    <Card className="attendance-card">

      <div className="attendance-label">
        {label}
      </div>

      <div className="attendance-value">
        {value}
      </div>

    </Card>
  );
}