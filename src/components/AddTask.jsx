import React, { useState } from "react";
import { useBoard } from "../context/BoardContext";
import { useParams, useNavigate } from "react-router-dom";

export default function AddTask() {
  const { columnId } = useParams();
  const navigate = useNavigate();
  const { addTask } = useBoard();

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "low",
    tags: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskData.title.trim()) return;

    const newTask = {
      ...taskData,
      id: Date.now().toString(),
      tags: taskData.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    addTask(columnId, newTask);
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Add New Task
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Task Title"
            value={taskData.title}
            onChange={(e) =>
              setTaskData({ ...taskData, title: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            required
          />
          <textarea
            placeholder="Description"
            value={taskData.description}
            onChange={(e) =>
              setTaskData({ ...taskData, description: e.target.value })
            }
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
          />
          <input
            type="text"
            placeholder="Tags (e.g., react, ui, bug)"
            value={taskData.tags}
            onChange={(e) =>
              setTaskData({ ...taskData, tags: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
          />
          <select
            value={taskData.priority}
            onChange={(e) =>
              setTaskData({ ...taskData, priority: e.target.value })
            }
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
          >
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}