function NoteCard({
  note,
  deleteNote,
  editNote,
  toggleFavorite,
  restoreNote,
  permanentlyDeleteNote,
  isTrash,
}) {
  return (
    <div className="note-card">
      <div className="note-top">
        <span className="category-badge">
          {note.category}
        </span>

        {!isTrash && (
          <button
            className={`favorite-btn ${
              note.isFavorite ? "favorite-active" : ""
            }`}
            onClick={() => toggleFavorite(note.id)}
            title="Favorite"
          >
            {note.isFavorite ? "★" : "☆"}
          </button>
        )}
      </div>

      <h3>{note.title}</h3>

      <p className="note-description">
        {note.description}
      </p>

      <div className="note-footer">
        <div>
          <span>Last updated</span>
          <small>{note.date}</small>
        </div>

        {!isTrash ? (
          <div className="card-actions">
            <button
              className="action-btn edit"
              onClick={() => editNote(note)}
            >
              Edit
            </button>

            <button
              className="action-btn delete"
              onClick={() => deleteNote(note.id)}
            >
              Delete
            </button>
          </div>
        ) : (
          <div className="card-actions">
            <button
              className="restore-btn"
              onClick={() => restoreNote(note.id)}
            >
              Restore
            </button>

            <button
              className="permanent-delete-btn"
              onClick={() =>
                permanentlyDeleteNote(note.id)
              }
            >
              Delete Forever
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default NoteCard;