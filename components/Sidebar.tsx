"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Employees", href: "/employees" },
  { name: "Attendance", href: "/attendance" },
  { name: "Leave", href: "/leave" },
  { name: "Payroll", href: "/payroll" },
  { name: "Recruitment", href: "/recruitment" },
  { name: "Performance", href: "/performance" },
  { name: "Settings", href: "/settings" },
];

type SidebarProps = {
  isOpen: boolean;
};

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <h1 className="logo">{isOpen ? "EmpyreanHRM" : "E"}</h1>

      <nav>
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-link ${
              pathname === item.href ? "active-link" : ""
            }`}
          >
            {isOpen ? item.name : item.name.charAt(0)}
          </Link>
        ))}
      </nav>
    </aside>
  );
}