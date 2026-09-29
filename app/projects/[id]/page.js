"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { useData } from "@/context/DataContext";

export default function ProjectDetails() {
  const { id } = useParams();
  const { projects, tasks, addTask, deleteTask } = useData();
  const project = projects.find((p) => p.id === id);
  const projectTasks = tasks.filter((t) => t.projectId === id);

  const [title, setTitle] = useState("");
  const [show, setShow] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addTask({
      projectId: id,
      title,
      description: "",
      status: "To Do",
      priority: "Medium",
      dueDate: new Date().toISOString().split("T")[0],
    });
    setTitle("");
    setShow(false);
  };

  if (!project) return <div>Loading...</div>;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold">{project.name}</h1>
        <p className="text-gray-500 mt-2">{project.description}</p>

        <div className="mt-8 flex justify-between items-center">
          <h2 className="text-xl font-bold">Tasks - {projectTasks.length}</h2>
          <button
            onClick={() => setShow(true)}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            + Add Task
          </button>
        </div>

        <div className="mt-4 bg-white rounded-xl shadow">
          {projectTasks.map((t) => (
            <div key={t.id} className="flex justify-between p-4 border-b">
              <div>
                <p className="font-medium">{t.title}</p>
                <span
                  className={`text-xs px-2 py-1 rounded ${t.status === "Done" ? "bg-green-100" : t.status === "In Progress" ? "bg-yellow-100" : "bg-gray-100"}`}
                >
                  {t.status}
                </span>
              </div>
              <button
                onClick={() => deleteTask(t.id)}
                className="text-red-500 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
          {projectTasks.length === 0 && (
            <p className="p-4 text-gray-400">No tasks yet</p>
          )}
        </div>

        {show && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <form onSubmit={handleAdd} className="bg-white p-6 rounded-xl w-96">
              <h2 className="font-bold mb-4">New Task</h2>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task title"
                className="w-full p-2 border rounded mb-3"
                required
              />
              <div className="flex gap-2">
                <button className="flex-1 bg-black text-white p-2 rounded">
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setShow(false)}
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
