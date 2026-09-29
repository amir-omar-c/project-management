"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { useData } from "@/context/DataContext";
import Link from "next/link";

export default function Projects() {
  const { projects, addProject } = useData();
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    addProject({ name, description: desc, status: "Planning" });
    setName("");
    setDesc("");
    setShowModal(false);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="flex justify-between mb-8">
          <h1 className="text-3xl font-bold">Projects</h1>
          <button
            onClick={() => setShowModal(true)}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            + New Project
          </button>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg"
            >
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-gray-500 text-sm mt-2">{p.description}</p>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {p.status}
                </span>
                <span className="text-xs text-gray-400">{p.createdAt}</span>
              </div>
            </Link>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <form onSubmit={handleAdd} className="bg-white p-6 rounded-xl w-96">
              <h2 className="font-bold text-xl mb-4">New Project</h2>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Project Name"
                className="w-full p-2 border rounded mb-3"
                required
              />
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Description"
                className="w-full p-2 border rounded mb-3"
                required
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-black text-white p-2 rounded"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-200 p-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
