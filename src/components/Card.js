import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const Card = ({ card, onDelete, onEdit }) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(card.text);
  const [progress, setProgress] = useState(card.progress || 0); 

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleBlur = () => {
    setEditing(false);
    onEdit(text);
  };

  const handleProgressEdit = () => {
    const newProgress = prompt("Enter progress percentage (0-100):", progress);
    if (newProgress !== null && !isNaN(newProgress)) {
      const clampedProgress = Math.min(100, Math.max(0, parseInt(newProgress)));
      setProgress(clampedProgress);
     
    }
  };

  return (
    <div className="card" style={style}>
      <div
        className="card-content"
        ref={setNodeRef}
        {...attributes}
        {...listeners}
      >
        {editing ? (
          <input
            type="text"
            value={text}
            autoFocus
            onChange={(e) => setText(e.target.value)}
            onBlur={handleBlur}
          />
        ) : (
          <p onDoubleClick={() => setEditing(true)}>{card.text}</p>
        )}
        
        <div className="progress-container" onDoubleClick={handleProgressEdit}>
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          <span className="progress-text">{progress}%</span>
        </div>
      </div>
      
      <button className="delete-btn" onClick={onDelete}>
        <img src="https://img.icons8.com/?size=20&id=85194&format=png&color=666666" alt="trash" />
      </button>
    </div>
  );
};

export default Card;