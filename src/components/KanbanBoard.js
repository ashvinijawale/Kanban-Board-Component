import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import Column from "./Column";

const initialData = {
  todo: [
    { id: "1", text: "Learn React" },
    { id: "2", text: "Create Kanban Board" },
  ],
  inProgress: [
    { id: "3", text: "Setup Project" },
  ],
  done: [
    { id: "4", text: "Install Dependencies" },
  ],
};

const KanbanBoard = () => {
  const [columns, setColumns] = useState(initialData);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleAddCard = (columnId) => {
    const text = prompt("Enter card title");
    if (!text) return;
    const newCard = { id: Date.now().toString(), text };
    setColumns((prev) => ({
      ...prev,
      [columnId]: [...prev[columnId], newCard],
    }));
  };

  const handleDeleteCard = (columnId, cardId) => {
    setColumns((prev) => ({
      ...prev,
      [columnId]: prev[columnId].filter((c) => c.id !== cardId),
    }));
  };

  const handleEditCard = (columnId, cardId, newText) => {
    setColumns((prev) => ({
      ...prev,
      [columnId]: prev[columnId].map((c) =>
        c.id === cardId ? { ...c, text: newText } : c
      ),
    }));
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    const isOverColumn = Object.keys(columns).includes(overId);
    const isOverCard = !isOverColumn;

    let sourceColId = null;
    let sourceIndex = -1;
    Object.keys(columns).forEach((colId) => {
      const idx = columns[colId].findIndex((card) => card.id === activeId);
      if (idx !== -1) {
        sourceColId = colId;
        sourceIndex = idx;
      }
    });

    if (!sourceColId) return;

    if (isOverColumn) {
      const destColId = overId;
      if (sourceColId === destColId) return;

      const sourceColumn = columns[sourceColId];
      const destColumn = columns[destColId];
      const newSourceCards = [...sourceColumn];
      const newDestCards = [...destColumn];
      const [movedCard] = newSourceCards.splice(sourceIndex, 1);
      newDestCards.push(movedCard);

      setColumns((prev) => ({
        ...prev,
        [sourceColId]: newSourceCards,
        [destColId]: newDestCards,
      }));
    } else if (isOverCard) {
      let destColId = null;
      let destIndex = -1;
      Object.keys(columns).forEach((colId) => {
        const idx = columns[colId].findIndex((card) => card.id === overId);
        if (idx !== -1) {
          destColId = colId;
          destIndex = idx;
        }
      });

      if (!destColId) return;

      if (sourceColId === destColId) {
        
        const column = columns[sourceColId];
        const newCards = arrayMove(column, sourceIndex, destIndex);
        setColumns((prev) => ({
          ...prev,
          [sourceColId]: newCards,
        }));
      } else {
        
        const sourceColumn = columns[sourceColId];
        const destColumn = columns[destColId];
        const newSourceCards = [...sourceColumn];
        const newDestCards = [...destColumn];
        const [movedCard] = newSourceCards.splice(sourceIndex, 1);
        newDestCards.splice(destIndex, 0, movedCard);

        setColumns((prev) => ({
          ...prev,
          [sourceColId]: newSourceCards,
          [destColId]: newDestCards,
        }));
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="board">
        {Object.keys(columns).map((colId) => {
          const title =
            colId === "todo"
              ? "Todo"
              : colId === "inProgress"
              ? "In Progress"
              : "Done";

          const className = colId;

          return (
            <Column
              key={colId}
              id={colId}
              className={className}
              title={title}
              cards={columns[colId]}
              onAddCard={() => handleAddCard(colId)}
              onDeleteCard={(cardId) => handleDeleteCard(colId, cardId)}
              onEditCard={(cardId, newText) => handleEditCard(colId, cardId, newText)}
            />
          );
        })}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;