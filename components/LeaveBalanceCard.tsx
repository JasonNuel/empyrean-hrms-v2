import Card from "./ui/Card";

type Props = {
  title: string;
  days: number;
};

export default function LeaveBalanceCard({
  title,
  days,
}: Props) {
  return (
    <Card className="leave-card">

      <div className="leave-title">
        {title}
      </div>

      <div className="leave-days">
        {days}
      </div>

      <div className="leave-subtitle">
        days remaining
      </div>

    </Card>
  );
}