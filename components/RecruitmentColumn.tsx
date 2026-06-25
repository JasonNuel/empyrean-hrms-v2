import CandidateCard from "./CandidateCard";

type Props = {
  title: string;
};

export default function RecruitmentColumn({
  title,
}: Props) {

  return (
    <div className="recruitment-column">

      <h2>{title}</h2>

      <CandidateCard
        name="John Smith"
        role="Frontend Developer"
      />

      <CandidateCard
        name="Grace Wilson"
        role="HR Specialist"
      />

    </div>
  );
}