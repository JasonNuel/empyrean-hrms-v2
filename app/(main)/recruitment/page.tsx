import RecruitmentColumn from "@/components/RecruitmentColumn";

export default function RecruitmentPage() {
  return (
    <div>

      <div className="page-header">

        <div>
          <h1>Recruitment</h1>

          <p>
            Track hiring pipeline
          </p>
        </div>

        <button className="solid-btn">
          Post Role
        </button>

      </div>

      <div className="kanban-board">

        <RecruitmentColumn title="Applied" />

        <RecruitmentColumn title="Screening" />

        <RecruitmentColumn title="Interview" />

        <RecruitmentColumn title="Offer" />

        <RecruitmentColumn title="Hired" />

      </div>

    </div>
  );
}