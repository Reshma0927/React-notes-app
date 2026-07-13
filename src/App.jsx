import React, { useEffect, useState } from "react";
import "./App.css";

import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";

const App = () => {
  const [input, setInput] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Add or Update Note
  function addItems() {
    if (input.trim() === "") {
      return;
    }

    if (editingId !== null) {
      setNotes(
        notes.map((note) =>
          note.id === editingId
            ? { ...note, text: input }
            : note
        )
      );

      setEditingId(null);
    } else {
      setNotes((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: input,
        },
      ]);
    }

    setInput("");
  }

  // Delete Note
  function deleteNote(id) {
    setNotes(notes.filter((note) => note.id !== id));
  }

  // Edit Note
  function editNote(note) {
    setInput(note.text);
    setEditingId(note.id);
  }

  // Save Notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Load Notes
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));

    if (savedNotes) {
      setNotes(savedNotes);
    }
  }, []);

  return (
    <div className="container">

      <h1 className="title">Notes App</h1>

      <NoteForm
        input={input}
        setInput={setInput}
        addItems={addItems}
        editingId={editingId}
      />

      <NotesList
        notes={notes}
        deleteNote={deleteNote}
        editNote={editNote}
      />

    </div>
  );
};

export default App;