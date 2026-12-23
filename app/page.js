"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { useData } from "@/context/DataContext";

export default function Dashboard() {
  const router = useRouter();
  const { projects, tasks } = useData();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const isLogged = sessionStorage.getItem("isLogged");
    if (isLogged !== "true") {
      router.replace("/login");
    } else {
      const t = setTimeout(() => setChecked(true), 0);
      return () => clearTimeout(t);
    }
  }, [router]);

  if (!checked) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8 bg-gray-50 min-h-screen">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Total Projects</h3>
            <p className="text-4xl font-bold mt-2">{projects.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Total Tasks</h3>
            <p className="text-4xl font-bold mt-2">{tasks.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Done Tasks</h3>
            <p className="text-4xl font-bold mt-2">
              {tasks.filter((t) => t.status === "Done").length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4">Recent Projects</h2>
          {projects.map((p) => (
            <div key={p.id} className="flex justify-between p-3 border-b">
              <span>{p.name}</span>
              <span className="text-sm bg-gray-100 px-2 py-1 rounded">
                {p.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
