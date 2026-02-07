import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Card from "./Card";


const Column = ({ id, title, cards, onAddCard, onDeleteCard, onEditCard, className }) => {
  const { setNodeRef: setColumnRef, isOver } = useDroppable({
    id,
  });

  return (
    <div
      className={`column ${className} ${isOver ? 'drop-over' : ''}`}
      ref={setColumnRef}
    >
      <h2>{title}</h2>
      <SortableContext items={cards.map((card) => card.id)} strategy={verticalListSortingStrategy}>
        <div className="cards">
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onDelete={() => onDeleteCard(card.id)}
              onEdit={(newText) => onEditCard(card.id, newText)}
            />
          ))}
        </div>
      </SortableContext>
      <button className="add-btn" onClick={onAddCard}>Add Card</button>
    </div>
  );
};

export default Column;