import { useState } from "react";
import { Fab } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

function CreateArea({ onAdd }) {
  const [note, setNote] = useState({ title: "", description: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setNote((prev) => ({ ...prev, [name]: value }));
  }

  function submitNote(e) {
    e.preventDefault();
    if (note.title || note.description) {
      onAdd({ ...note, completed: false });
      setNote({ title: "", description: "" });
    }
  }

  return (
    <form className="create-area" onSubmit={submitNote}>
      <input
        type="text"
        name="title"
        placeholder="Title..."
        value={note.title}
        onChange={handleChange}
      />
      <textarea
        name="description"
        rows="4"
        placeholder="Add description..."
        value={note.description}
        onChange={handleChange}
      />
      <Fab type="submit">
        <AddIcon />
      </Fab>
    </form>
  );
}

export default CreateArea;
