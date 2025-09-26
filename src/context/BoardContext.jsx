import React, { createContext, useContext, useState, useEffect } from "react";


const BoardContext = createContext();

const initialData = {
  backlog: [
    {
      id: "1",
      title: "Design Landing Page",
      description: "Create a modern and responsive design for the homepage.",
      priority: "high",
      tags: ["design", "ui", "web"],
    },
    {
      id: "2",
      title: "Implement User Authentication",
      description: "Develop login, signup, and password reset functionalities.",
      priority: "medium",
      tags: ["backend", "security"],
    },
  ],
  todo: [
    {
      id: "3",
      title: "Setup Project Structure",
      description: "Initialize a new React project and configure routing.",
      priority: "high",
      tags: ["frontend", "setup"],
    },
  ],
  inprogress: [
    {
      id: "4",
      title: "Build Kanban Board",
      description: "Develop the main component for the drag-and-drop board.",
      priority: "medium",
      tags: ["frontend", "ui"],
    },
  ],
  done: [
    {
      id: "5",
      title: "Initial Commit",
      description: "Push the basic project files to a Git repository.",
      priority: "low",
      tags: ["git"],
    },
  ],
};

export function BoardProvider({ children }) {
  const [columns, setColumns] = useState(() => {
    try {
      const stored = localStorage.getItem("kanbanColumns");
      // Use initialData if localStorage is empty or fails
      const data = stored ? JSON.parse(stored) : initialData;
      // Ensure all initialData keys are present even if not in localStorage
      return { ...initialData, ...data };
    } catch {
      return initialData;
    }
  });

  useEffect(() => {
    localStorage.setItem("kanbanColumns", JSON.stringify(columns));
  }, [columns]);

  const addTask = (columnId, task) => {
    setColumns((cols) => ({
      ...cols,
      [columnId]: [...cols[columnId], task],
    }));
  };

  const removeTask = (columnId, taskId) => {
    setColumns((cols) => ({
      ...cols,
      [columnId]: cols[columnId].filter((t) => t.id !== taskId),
    }));
  };

  const editTask = (columnId, taskId, updatedFields) => {
    setColumns((cols) => ({
      ...cols,
      [columnId]: cols[columnId].map((t) =>
        t.id === taskId ? { ...t, ...updatedFields } : t
      ),
    }));
  };

  const setColumnTasks = (columnId, tasks) => {
    setColumns((cols) => ({
      ...cols,
      [columnId]: tasks,
    }));
  };

  return (
    <BoardContext.Provider
      value={{ columns, addTask, removeTask, editTask, setColumnTasks }}
    >
      {children}
    </BoardContext.Provider>
  );
}

export function useBoard() {
  return useContext(BoardContext);
}