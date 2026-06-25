import Card from "./ui/Card";

type Props = {
  title: string;
  value: string;
};

export default function PayrollCard({
  title,
  value,
}: Props) {
  return (
    <Card className="payroll-card">

      <div className="payroll-title">
        {title}
      </div>

      <div className="payroll-value">
        {value}
      </div>

    </Card>
  );
}