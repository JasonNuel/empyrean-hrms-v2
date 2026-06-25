import Card from "./ui/Card";

const payroll = [
{
name:"Emmanuel Jason",
gross:"₦850,000",
tax:"₦85,000",
net:"₦765,000"
},
{
name:"Sarah Wilson",
gross:"₦700,000",
tax:"₦70,000",
net:"₦630,000"
},
{
name:"David Lin",
gross:"₦620,000",
tax:"₦62,000",
net:"₦558,000"
}
];

export default function PayrollTable() {
  return (
    <Card>

      <table>

        <thead>
          <tr>
            <th>Employee</th>
            <th>Gross Pay</th>
            <th>Tax</th>
            <th>Net Pay</th>
            <th></th>
          </tr>
        </thead>

        <tbody>

          {payroll.map((employee)=>(

            <tr key={employee.name}>

              <td>{employee.name}</td>

              <td>{employee.gross}</td>

              <td>{employee.tax}</td>

              <td>{employee.net}</td>

              <td>

                <button className="outline-btn">
                  Payslip
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </Card>
  );
}