import React from "react";

export default function TaskModal({ task, onClose, onUpdate, onDelete }) {
  const handleChange = (field) => (e) => {
    onUpdate(field, e.target.value);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50 p-4 transition-opacity duration-300 animate-fade-in">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto relative transform transition-all duration-300 scale-100 animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 font-bold text-xl transition-colors"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
          Task Details
        </h2>

        <div className="flex flex-col gap-4">
          <label className="block">
            <span className="text-gray-700 font-medium">Title</span>
            <input
              type="text"
              value={task.title}
              onChange={handleChange("title")}
              className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            />
          </label>

          <label className="block">
            <span className="text-gray-700 font-medium">Description</span>
            <textarea
              value={task.description || ""}
              onChange={handleChange("description")}
              rows={4}
              className="w-full border rounded-lg px-4 py-2 mt-1 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            />
          </label>

          <label className="block">
            <span className="text-gray-700 font-medium">Priority</span>
            <select
              value={task.priority || "low"}
              onChange={handleChange("priority")}
              className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
          </label>

          <label className="block">
            <span className="text-gray-700 font-medium">
              Tags (comma separated)
            </span>
            <input
              type="text"
              value={task.tags?.join(", ") || ""}
              onChange={(e) =>
                onUpdate(
                  "tags",
                  e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                )
              }
              className="w-full border rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <button
            onClick={onDelete}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105"
          >
            Delete
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}