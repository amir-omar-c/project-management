"use client";
import { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext();

const initialProjects = [
  { id: "1", name: "Website Redesign", description: "Redesign company website", status: "In Progress", progress: 65, createdAt: "2024-01-15" },
  { id: "2", name: "Mobile App", description: "Build new mobile application", status: "Planning", progress: 20, createdAt: "2024-02-01" },
];

const initialTasks = [
  { id: "1", projectId: "1", title: "Design Homepage", description: "Create new homepage design", status: "Done", priority: "High", dueDate: "2024-02-10" },
  { id: "2", projectId: "1", title: "Develop Header", description: "Code the header component", status: "In Progress", priority: "Medium", dueDate: "2024-02-15" },
  { id: "3", projectId: "2", title: "Setup Project", description: "Initialize React Native project", status: "To Do", priority: "High", dueDate: "2024-02-20" },
];

export function DataProvider({ children }) {
  const [projects, setProjects] = useState(initialProjects);
  const [tasks, setTasks] = useState(initialTasks);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("pm-data");
    if (saved) {
      const parsed = JSON.parse(saved);
      setProjects(parsed.projects || initialProjects);
      setTasks(parsed.tasks || initialTasks);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("pm-data", JSON.stringify({ projects, tasks }));
    }
  }, [projects, tasks, isLoaded]);

  const addProject = (project) => {
    const newProject = {...project, id: Date.now().toString(), progress: 0, createdAt: new Date().toISOString().split('T')[0] };
    setProjects([...projects, newProject]);
  };

  const addTask = (task) => {
    const newTask = {...task, id: Date.now().toString() };
    setTasks([...tasks, newTask]);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(tasks.map(t => t.id === taskId? {...t, status: newStatus } : t));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(t => t.id!== taskId));
  };

  return (
    <DataContext.Provider value={{ projects, tasks, addProject, addTask, updateTaskStatus, deleteTask }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);