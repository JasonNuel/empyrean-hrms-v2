"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const router = useRouter();
  useEffect(() => {
  const user = localStorage.getItem("user");

  if (!user) {
    router.push("/");
  }
}, [router]);

  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app-shell">

      <Sidebar isOpen={sidebarOpen} />

      <div className="content">

        <Topbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <main>
          {children}
        </main>

      </div>

    </div>
  );
}