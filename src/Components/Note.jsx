import { useState } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

function Note({
  id,
  title,
  description,
  completed,
  onDelete,
  onToggle,
  onEdit,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editedDescription, setEditedDescription] = useState(description);

  const isSaveDisabled =
    editedTitle.trim() === "" || editedDescription.trim() === "";

  function handleSave() {
    if (!isSaveDisabled) {
      onEdit(id, editedTitle, editedDescription);
      setIsEditing(false);
    }
  }

  return (
    <div className="note">
      {isEditing ? (
        <div className="edit-container">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            placeholder="Enter a title"
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            placeholder="Enter a description"
          />
          <div className="save-container">
            <button
              className={`save-btn ${isSaveDisabled ? "disabled" : ""}`}
              onClick={handleSave}
              disabled={isSaveDisabled}
            >
              <CheckCircleIcon />
            </button>
          </div>
        </div>
      ) : (
        <>
          <h3 style={{ textDecoration: completed ? "line-through" : "none" }}>
            {title}
          </h3>
          <p style={{ textDecoration: completed ? "line-through" : "none" }}>
            {description}
          </p>

          <div className="note-actions">
            <button className="complete-btn" onClick={() => onToggle(id)}>
              <CheckCircleIcon />
            </button>

            {!completed && (
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                <EditIcon />
              </button>
            )}

            <button className="delete-btn" onClick={() => onDelete(id)}>
              <DeleteIcon />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Note;
