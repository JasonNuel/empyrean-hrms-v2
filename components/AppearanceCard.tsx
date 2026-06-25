"use client";

import { useEffect, useState } from "react";
import Card from "./ui/Card";

export default function AppearanceCard() {

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    document.body.setAttribute(
      "data-theme",
      theme
    );
  }, [theme]);

  const changeTheme = (newTheme: string) => {

    setTheme(newTheme);

    localStorage.setItem(
      "theme",
      newTheme
    );

    document.body.setAttribute(
      "data-theme",
      newTheme
    );
  };

  return (
    <Card>

      <h2>Appearance</h2>

      <select
        value={theme}
        onChange={(e) =>
          changeTheme(e.target.value)
        }
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="maroon">Maroon</option>
      </select>

    </Card>
  );
}