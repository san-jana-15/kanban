import React from "react";
import { useBoard } from "../context/BoardContext";
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import Column from "./Column";

const columnsMeta = {
  backlog: { title: "Backlog", color: "from-gray-200 to-gray-100" },
  todo: { title: "To Do", color: "from-blue-200 to-blue-100" },
  inprogress: { title: "In Progress", color: "from-yellow-200 to-yellow-100" },
  done: { title: "Done", color: "from-green-200 to-green-100" },
};

export default function Board() {
  const { columns, setColumnTasks } = useBoard();

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceColId = source.droppableId;
    const destColId = destination.droppableId;

    if (sourceColId === destColId) {
      const items = Array.from(columns[sourceColId]);
      const [moved] = items.splice(source.index, 1);
      items.splice(destination.index, 0, moved);
      setColumnTasks(sourceColId, items);
    } else {
      const sourceItems = Array.from(columns[sourceColId]);
      const destItems = Array.from(columns[destColId]);
      const [moved] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, moved);
      setColumnTasks(sourceColId, sourceItems);
      setColumnTasks(destColId, destItems);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6 font-sans">
      <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-12 text-gray-800 drop-shadow-lg animate-fade-in">
        
        Kanban Board
      </h1>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
          {Object.entries(columnsMeta).map(([columnId, { title, color }]) => (
            <Droppable key={columnId} droppableId={columnId}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`flex-shrink-0 w-80 md:w-96 min-h-[70vh] rounded-3xl p-5 flex flex-col bg-gradient-to-b ${color} shadow-xl border border-white/30 backdrop-blur-md transition-all duration-300 hover:shadow-2xl`}
                >
                  <Column
                    columnId={columnId}
                    title={title}
                    tasks={columns[columnId]}
                  />
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}