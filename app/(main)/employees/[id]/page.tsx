import Card from "@/components/ui/Card";

export default function EmployeeProfilePage() {
  return (
    <div>

      <div className="profile-header">

        <div className="profile-avatar">
          EJ
        </div>

        <div>

          <h1>Emmanuel Jason</h1>

          <p>
            Frontend Developer • Engineering
          </p>

        </div>

      </div>

      <div className="tabs">

        <button className="active-tab">
          Overview
        </button>

        <button>Documents</button>

        <button>Leave History</button>

        <button>Payroll</button>

        <button>Performance</button>

      </div>

      <div className="profile-grid">

        <Card>

          <h2>Personal Information</h2>

          <div className="info-grid">

            <div>
              <span>Email</span>
              <p>emmanuel@cloudhrm.com</p>
            </div>

            <div>
              <span>Phone</span>
              <p>+234 800 123 4567</p>
            </div>

            <div>
              <span>Department</span>
              <p>Engineering</p>
            </div>

            <div>
              <span>Manager</span>
              <p>Sarah Wilson</p>
            </div>

            <div>
              <span>Status</span>
              <p>Active</p>
            </div>

            <div>
              <span>Hire Date</span>
              <p>Jan 12, 2024</p>
            </div>

          </div>

        </Card>

        <Card>

          <h2>Recent Activity</h2>

          <ul className="activity-list">

            <li>Clocked in at 8:12 AM</li>

            <li>Submitted leave request</li>

            <li>Completed Q2 review</li>

          </ul>

        </Card>

      </div>

    </div>
  );
}