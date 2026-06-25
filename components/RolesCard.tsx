import Card from "./ui/Card";

const roles = [

"Employee",

"Manager",

"HR Admin",

"Payroll Admin"

];

export default function RolesCard(){

return(

<Card>

<h2>Roles & Permissions</h2>

<ul className="roles-list">

{roles.map((role)=>(

<li key={role}>

{role}

</li>

))}

</ul>

</Card>

);

}