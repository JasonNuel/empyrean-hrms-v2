"use client";

import { useEffect, useState } from "react";
import Card from "./ui/Card";

export default function CompanyProfileCard() {
  const [companyName, setCompanyName] = useState("");
  const [industry, setIndustry] = useState("");
  const [hq, setHq] = useState("");
  const [employees, setEmployees] = useState("");

  useEffect(() => {
    setCompanyName(
      localStorage.getItem("companyName") || "EmpyreanHRM Ltd"
    );

    setIndustry(
      localStorage.getItem("industry") || "Technology"
    );

    setHq(
      localStorage.getItem("hq") || "Lagos, Nigeria"
    );

    setEmployees(
      localStorage.getItem("employees") || "248"
    );
  }, []);

  const saveSettings = () => {
    localStorage.setItem("companyName", companyName);
    localStorage.setItem("industry", industry);
    localStorage.setItem("hq", hq);
    localStorage.setItem("employees", employees);

    alert("Settings saved successfully");
  };

  return (
    <Card>

      <h2>Company Profile</h2>

      <div className="settings-grid">

        <div>
          <label>Company Name</label>

          <input
            value={companyName}
            onChange={(e) =>
              setCompanyName(e.target.value)
            }
            className="settings-input"
          />
        </div>

        <div>
          <label>Industry</label>

          <input
            value={industry}
            onChange={(e) =>
              setIndustry(e.target.value)
            }
            className="settings-input"
          />
        </div>

        <div>
          <label>Headquarters</label>

          <input
            value={hq}
            onChange={(e) =>
              setHq(e.target.value)
            }
            className="settings-input"
          />
        </div>

        <div>
          <label>Employees</label>

          <input
            value={employees}
            onChange={(e) =>
              setEmployees(e.target.value)
            }
            className="settings-input"
          />
        </div>

      </div>

      <button
        className="solid-btn"
        onClick={saveSettings}
      >
        Save Changes
      </button>

    </Card>
  );
}