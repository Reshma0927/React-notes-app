import React from "react";
import NoteCard from "./NoteCard.jsx";

const NotesList = ({ notes, deleteNote, editNote }) => {
  return (
    <div className="notes-list">

      {notes.length === 0 ? (
        <p className="empty-message">
          No notes yet. Start writing!
        </p>
      ) : (
        notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            editNote={editNote}
          />
        ))
      )}

    </div>
  );
};

export default NotesList;
