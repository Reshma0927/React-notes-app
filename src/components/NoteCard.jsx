import React from "react";

const NoteCard = ({ note, deleteNote, editNote }) => {
  return (
    <div className="note-card">

      <p className="note-text">
        {note.text}
      </p>

      <div className="note-buttons">

        <button
          className="edit-btn"
          onClick={() => editNote(note)}
        >
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteNote(note.id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default NoteCard;