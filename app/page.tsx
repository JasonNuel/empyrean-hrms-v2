"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const users = [
      {
        email: "admin@empyreanhrm.com",
        password: "Password123",
        role: "admin",
      },
      {
        email: "hr@empyreanhrm.com",
        password: "Password123",
        role: "hr",
      },
      {
        email: "employee@empyreanhrm.com",
        password: "Password123",
        role: "employee",
      },
    ];

    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (!user) {
      alert("Invalid credentials");
      return;
    }

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    router.push("/dashboard");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>EmpyreanHRM</h1>

        <p>
          Sign in to continue
        </p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
        >
          Login
        </button>

      </div>

    </div>
  );
}