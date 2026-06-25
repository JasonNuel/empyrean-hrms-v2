import PerformanceCard from "@/components/PerformanceCard";
import DepartmentPerformance from "@/components/DepartmentPerformance";
import GoalsTable from "@/components/GoalsTable";
import FeedbackPanel from "@/components/FeedbackPanel";

export default function PerformancePage() {

return(

<div>

<div className="page-header">

<div>

<h1>Performance</h1>

<p>
Review employee goals and evaluations
</p>

</div>

</div>

<div className="metrics-grid">

<PerformanceCard
title="Review Completion"
value="72%"
subtitle="Q2 2026"
/>

<PerformanceCard
title="Goals Completed"
value="54"
subtitle="This quarter"
/>

<PerformanceCard
title="Pending Reviews"
value="16"
subtitle="Awaiting managers"
/>

</div>

<div style={{marginTop:"24px"}}>

<DepartmentPerformance/>

</div>

<div style={{marginTop:"24px"}}>

<GoalsTable/>

</div>

<div style={{marginTop:"24px"}}>

<FeedbackPanel/>

</div>

</div>

);

}