import Card from "./ui/Card";

export default function PayrollProgress() {

  const steps = [
    "Calculation",
    "Review",
    "Approval",
    "Paid"
  ];

  return (
    <Card>

      <h2>Payroll Run Status</h2>

      <div className="progress-steps">

        {steps.map((step) => (

          <div
            key={step}
            className="step active-step"
          >
            {step}
          </div>

        ))}

      </div>

    </Card>
  );
}