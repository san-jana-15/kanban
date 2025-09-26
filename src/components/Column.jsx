import React from "react";
import { useBoard } from "../context/BoardContext";
import { useNavigate } from "react-router-dom";
import TaskCard from "./TaskCard";
import { Draggable } from "react-beautiful-dnd";
import TaskModal from "./TaskModal";
import { useState } from "react";

export default function Column({ columnId, title, tasks }) {
  const navigate = useNavigate();
  const { editTask, removeTask } = useBoard();
  const [selectedTask, setSelectedTask] = useState(null);

  const handleUpdateTask = (field, value) => {
    if (selectedTask) {
      editTask(columnId, selectedTask.id, { [field]: value });
      setSelectedTask((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleDeleteTask = () => {
    if (selectedTask) {
      removeTask(columnId, selectedTask.id);
      setSelectedTask(null);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 border-b-4 border-purple-600 pb-2 select-none flex justify-between items-center">
        <span>{title}</span>
        <span className="text-sm text-gray-400 font-normal">{tasks.length}</span>
      </h2>

      {/* Scrollable area for tasks */}
      <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
        {tasks.map((task, index) => (
          <Draggable key={task.id} draggableId={task.id} index={index}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                className="focus:outline-none"
              >
                <TaskCard task={task} onClick={() => setSelectedTask(task)} />
              </div>
            )}
          </Draggable>
        ))}
      </div>

      <button
        onClick={() => navigate(`/add-task/${columnId}`)}
        className="mt-4 bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors duration-300 shadow-lg hover:shadow-xl"
      >
        + Add Task
      </button>

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
}