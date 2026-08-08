import { useEffect, useState } from "react";

function NoteForm({
  addNote,
  editNote,
  updateNote,
  cancelEdit,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Personal");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setDescription(editNote.description);
      setCategory(editNote.category || "Personal");
    } else {
      setTitle("");
      setDescription("");
      setCategory("Personal");
    }
  }, [editNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      title.trim() === "" ||
      description.trim() === ""
    ) {
      alert("Please enter title and description");
      return;
    }

    if (editNote) {
      updateNote({
        ...editNote,
        title,
        description,
        category,
      });
    } else {
      addNote({
        title,
        description,
        category,
      });
    }

    setTitle("");
    setDescription("");
    setCategory("Personal");
  };

  return (
    <div className="form-overlay">
      <form className="note-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <div>
            <p className="form-label">
              {editNote ? "EDIT NOTE" : "NEW NOTE"}
            </p>

            <h2>
              {editNote
                ? "Update your note"
                : "Create a new note"}
            </h2>
          </div>

          <button
            type="button"
            className="close-btn"
            onClick={cancelEdit}
          >
            ×
          </button>
        </div>

        <div className="input-group">
          <label>Title</label>

          <input
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Study">Study</option>
            <option value="Ideas">Ideas</option>
          </select>
        </div>

        <div className="input-group">
          <label>Description</label>

          <textarea
            placeholder="Start writing your note..."
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
          ></textarea>
        </div>

        <div className="form-buttons">
          <button
            type="button"
            className="cancel-btn"
            onClick={cancelEdit}
          >
            Cancel
          </button>

          <button type="submit" className="save-btn">
            {editNote ? "Update Note" : "Save Note"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default NoteForm;