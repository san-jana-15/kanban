import React from "react";

export default function TaskCard({ task, onClick }) {
  const priorityColors = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl p-4 cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] flex flex-col gap-2"
    >
      {/* Title */}
      <div className="text-lg font-bold text-gray-900 truncate">
        {task.title}
      </div>

      {/* Description */}
      <div className="text-sm text-gray-600 line-clamp-3">
        {task.description}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-2">
        {task.tags?.map((tag, i) => (
          <span
            key={i}
            className="bg-blue-100 text-blue-700 text-xs px-2.5 py-1 rounded-full font-medium select-none"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Priority */}
      <div
        className={`self-start px-3 py-1 rounded-full text-xs font-bold uppercase select-none mt-2 ${
          priorityColors[task.priority] || priorityColors.low
        }`}
      >
        {task.priority?.toUpperCase()}
      </div>
    </div>
  );
}