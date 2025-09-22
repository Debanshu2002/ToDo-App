import { useState, useEffect } from "react";
import "./App.css";
import Header from "./Components/Header";
import CreateArea from "./Components/CreateArea";
import Note from "./Components/Note";

function App() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("notes");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to parse notes from localStorage:", e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  function addNewNote(newNote) {
    setNotes((prev) => [
      ...prev,
      { ...newNote, completed: !!newNote.completed },
    ]);
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((_, index) => index !== id));
  }

  function toggleComplete(id) {
    setNotes((prev) =>
      prev.map((note, index) =>
        index === id ? { ...note, completed: !note.completed } : note
      )
    );
  }

  function editNote(id, newTitle, newDescription) {
    setNotes((prev) =>
      prev.map((note, index) =>
        index === id
          ? { ...note, title: newTitle, description: newDescription }
          : note
      )
    );
  }

  return (
    <>
      <Header />
      <CreateArea onAdd={addNewNote} />
      <div className="notes-container">
        {notes.map((note, index) => (
          <Note
            key={index}
            id={index}
            title={note.title}
            description={note.description}
            completed={note.completed}
            onDelete={deleteNote}
            onToggle={toggleComplete}
            onEdit={editNote}
          />
        ))}
      </div>
    </>
  );
}

export default App;
