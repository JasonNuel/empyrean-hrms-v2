import Card from "./ui/Card";

type MetricCardProps = {
  label: string;
  value: string | number;
  subtext: string;
};

export default function MetricCard({
  label,
  value,
  subtext,
}: MetricCardProps) {
  return (
    <Card className="metric-card">
      <div className="metric-label">{label}</div>

      <div className="metric-value">
        {value}
      </div>

      <div className="metric-subtext">
        {subtext}
      </div>
    </Card>
  );
}