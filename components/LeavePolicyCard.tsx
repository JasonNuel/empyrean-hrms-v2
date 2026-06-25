import Card from "./ui/Card";

export default function LeavePolicyCard(){

return(

<Card>

<h2>Leave Policies</h2>

<table>

<thead>

<tr>

<th>Type</th>

<th>Days</th>

</tr>

</thead>

<tbody>

<tr>

<td>Annual Leave</td>

<td>21</td>

</tr>

<tr>

<td>Sick Leave</td>

<td>10</td>

</tr>

<tr>

<td>Maternity Leave</td>

<td>90</td>

</tr>

</tbody>

</table>

</Card>

);

}