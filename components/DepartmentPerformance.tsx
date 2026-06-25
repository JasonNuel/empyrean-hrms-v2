import Card from "./ui/Card";

const departments = [
{
name:"Engineering",
score:92
},
{
name:"Marketing",
score:87
},
{
name:"Sales",
score:84
},
{
name:"Operations",
score:89
}
];

export default function DepartmentPerformance(){

return(

<Card>

<h2>Department Performance</h2>

<div className="department-list">

{departments.map((department)=>(

<div key={department.name}>

<div className="department-row">

<span>{department.name}</span>

<span>{department.score}%</span>

</div>

<div className="progress-bar">

<div
className="progress-fill"
style={{
width:`${department.score}%`
}}
/>

</div>

</div>

))}

</div>

</Card>

)

}