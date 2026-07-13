import React from "react";

const NoteForm = ({ input, setInput, addItems, editingId }) => {
    return (
        <div className="note-form">

            <input
                type="text"
                placeholder="How was your day?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        additems();
                    }
                }}
                className="note-input"

            />

            <button
                onClick={addItems}
                className="add-btn"
            >
                {editingId !== null ? "Update Note" : "Add Note"}
            </button>

        </div>
    );
};

export default NoteForm;