"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = (path) => pathname === path ? "bg-gray-900 text-white" : "text-gray-400 hover:bg-gray-800 hover:text-white";

  return (
    <div className="w-64 bg-black min-h-screen p-5 flex flex-col">
      <h1 className="text-white text-xl font-bold mb-10">ProjectManager</h1>
      
      <nav className="flex flex-col gap-2 flex-1">
        <Link href="/" className={`p-3 rounded-lg ${isActive("/")}`}>📊 Dashboard</Link>
        <Link href="/projects" className={`p-3 rounded-lg ${isActive("/projects")}`}>📁 Projects</Link>
        <Link href="/kanban" className={`p-3 rounded-lg ${isActive("/kanban")}`}>📋 Kanban Board</Link>
      </nav>

      <button onClick={()=> router.push("/login")} className="text-gray-400 hover:text-white text-left p-3">
        🚪 Logout
      </button>
    </div>
  );
}