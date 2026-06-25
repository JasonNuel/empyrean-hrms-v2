import Card from "./ui/Card";

type Props = {
  name: string;
  role: string;
};

export default function CandidateCard({
  name,
  role,
}: Props) {
  return (
    <Card className="candidate-card">

      <div className="candidate-avatar">
        {name.slice(0,2)}
      </div>

      <h3>{name}</h3>

      <p>{role}</p>

    </Card>
  );
}