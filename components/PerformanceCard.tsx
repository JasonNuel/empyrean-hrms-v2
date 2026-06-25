import Card from "./ui/Card";

type Props = {
  title: string;
  value: string;
  subtitle: string;
};

export default function PerformanceCard({
  title,
  value,
  subtitle,
}: Props) {
  return (
    <Card className="performance-card">

      <div className="performance-title">
        {title}
      </div>

      <div className="performance-value">
        {value}
      </div>

      <div className="performance-subtitle">
        {subtitle}
      </div>

    </Card>
  );
}