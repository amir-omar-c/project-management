"use client";
import Sidebar from "@/components/Sidebar";
import { useData } from "@/context/DataContext";

const columns = ["To Do", "In Progress", "Done"];

export default function Kanban() {
  const { tasks, updateTaskStatus } = useData();

  const onDragStart = (e, taskId) => {
    e.dataTransfer.setData("taskId", taskId);
  };

  const onDrop = (e, status) => {
    const taskId = e.dataTransfer.getData("taskId");
    updateTaskStatus(taskId, status);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Kanban Board</h1>
        <div className="grid grid-cols-3 gap-6">
          {columns.map((col) => (
            <div
              key={col}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDrop(e, col)}
              className="bg-gray-50 rounded-xl p-4 min-h-[500px]"
            >
              <h2 className="font-bold mb-4 flex justify-between">
                {col}
                <span className="bg-white px-2 rounded text-sm">
                  {tasks.filter((t) => t.status === col).length}
                </span>
              </h2>
              <div className="space-y-3">
                {tasks
                  .filter((t) => t.status === col)
                  .map((task) => (
                    <div
                      key={task.id}
                      draggable
                      onDragStart={(e) => onDragStart(e, task.id)}
                      className="bg-white p-4 rounded-lg shadow cursor-move"
                    >
                      <p className="font-medium">{task.title}</p>
                      <p className="text-xs text-gray-400 mt-2">
                        {task.priority} - {task.dueDate}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
