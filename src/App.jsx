import { useEffect, useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");

    if (!savedNotes) return [];

    try {
      const parsedNotes = JSON.parse(savedNotes);

      // Old notes ko new structure ke compatible banata hai
      return parsedNotes.map((note) => ({
        ...note,
        category: note.category || "Personal",
        isFavorite: note.isFavorite || false,
        isDeleted: note.isDeleted || false,
      }));
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [editNote, setEditNote] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [activeSection, setActiveSection] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Personal", "Work", "Study", "Ideas"];

  // Save data in Local Storage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add Note
  const addNote = (note) => {
    const newNote = {
      id: Date.now(),
      title: note.title,
      description: note.description,
      category: note.category,
      isFavorite: false,
      isDeleted: false,
      date: new Date().toLocaleString(),
    };

    setNotes((prevNotes) => [newNote, ...prevNotes]);
    setShowForm(false);
  };

  // Edit Note
  const startEdit = (note) => {
    setEditNote(note);
    setShowForm(true);
  };

  // Update Note
  const updateNote = (updatedNote) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === updatedNote.id
          ? {
              ...note,
              ...updatedNote,
              date: new Date().toLocaleString(),
            }
          : note
      )
    );

    setEditNote(null);
    setShowForm(false);
  };

  // Move note to trash
  const deleteNote = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              isDeleted: true,
            }
          : note
      )
    );
  };

  // Restore Note
  const restoreNote = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              isDeleted: false,
            }
          : note
      )
    );
  };

  // Permanently Delete
  const permanentlyDeleteNote = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this note?"
    );

    if (!confirmDelete) return;

    setNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== id)
    );
  };

  // Favorite / Unfavorite
  const toggleFavorite = (id) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id
          ? {
              ...note,
              isFavorite: !note.isFavorite,
            }
          : note
      )
    );
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditNote(null);
    setShowForm(false);
  };

  // Sidebar section change
  const changeSection = (section) => {
    setActiveSection(section);
    setSearch("");
    setShowForm(false);
    setEditNote(null);
  };

  // Notes according to sidebar
  let sectionNotes = [];

  if (activeSection === "all") {
    sectionNotes = notes.filter((note) => !note.isDeleted);
  }

  if (activeSection === "favorites") {
    sectionNotes = notes.filter(
      (note) => note.isFavorite && !note.isDeleted
    );
  }

  if (activeSection === "categories") {
    sectionNotes = notes.filter((note) => {
      if (note.isDeleted) return false;

      if (selectedCategory === "All") {
        return true;
      }

      return note.category === selectedCategory;
    });
  }

  if (activeSection === "trash") {
    sectionNotes = notes.filter((note) => note.isDeleted);
  }

  // Search
  const filteredNotes = sectionNotes.filter((note) => {
    const query = search.toLowerCase();

    return (
      note.title.toLowerCase().includes(query) ||
      note.description.toLowerCase().includes(query) ||
      note.category.toLowerCase().includes(query)
    );
  });

  const activeNotesCount = notes.filter(
    (note) => !note.isDeleted
  ).length;

  // Heading according to sidebar
  const getHeading = () => {
    if (activeSection === "favorites") return "Favorite Notes";
    if (activeSection === "categories") return "Categories";
    if (activeSection === "trash") return "Trash";

    return "All Notes";
  };

  return (
    <div className="app-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">N</div>
          <h2>NoteFlow</h2>
        </div>

        <nav>
          <button
            className={`nav-item ${
              activeSection === "all" ? "active" : ""
            }`}
            onClick={() => changeSection("all")}
          >
            <span>▣</span>
            All Notes
          </button>

          <button
            className={`nav-item ${
              activeSection === "favorites" ? "active" : ""
            }`}
            onClick={() => changeSection("favorites")}
          >
            <span>★</span>
            Favorites
          </button>

          <button
            className={`nav-item ${
              activeSection === "categories" ? "active" : ""
            }`}
            onClick={() => changeSection("categories")}
          >
            <span>▤</span>
            Categories
          </button>

          <button
            className={`nav-item ${
              activeSection === "trash" ? "active" : ""
            }`}
            onClick={() => changeSection("trash")}
          >
            <span>⌫</span>
            Trash
          </button>
        </nav>

        <div className="sidebar-footer">
          <p>Notes saved locally</p>
          <small>
            {activeNotesCount}{" "}
            {activeNotesCount === 1 ? "note" : "notes"}
          </small>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-header">
          <div>
            <p className="small-heading">Workspace</p>
            <h1>{getHeading()}</h1>
          </div>

          {activeSection !== "trash" && (
            <button
              className="new-note-btn"
              onClick={() => {
                setEditNote(null);
                setShowForm(true);
              }}
            >
              + New Note
            </button>
          )}
        </header>

        {/* Search */}
        <div className="search-section">
          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search your notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Category Filters */}
        {activeSection === "categories" && (
          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "category-btn category-active"
                    : "category-btn"
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <NoteForm
            addNote={addNote}
            editNote={editNote}
            updateNote={updateNote}
            cancelEdit={cancelEdit}
          />
        )}

        <section className="notes-section">
          <div className="section-header">
            <div>
              <h2>{getHeading()}</h2>

              <p>
                {filteredNotes.length}{" "}
                {filteredNotes.length === 1
                  ? "note"
                  : "notes"}
              </p>
            </div>
          </div>

          <div className="notes-grid">
            {filteredNotes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  {activeSection === "trash"
                    ? "🗑"
                    : activeSection === "favorites"
                    ? "★"
                    : "✎"}
                </div>

                <h3>
                  {activeSection === "trash"
                    ? "Trash is empty"
                    : activeSection === "favorites"
                    ? "No favorite notes"
                    : "No notes found"}
                </h3>

                <p>
                  {activeSection === "trash"
                    ? "Deleted notes will appear here."
                    : activeSection === "favorites"
                    ? "Mark a note as favorite to see it here."
                    : "Create a note to start organizing your ideas."}
                </p>

                {activeSection !== "trash" &&
                  activeSection !== "favorites" && (
                    <button
                      className="empty-button"
                      onClick={() => setShowForm(true)}
                    >
                      Create Note
                    </button>
                  )}
              </div>
            ) : (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  deleteNote={deleteNote}
                  editNote={startEdit}
                  toggleFavorite={toggleFavorite}
                  restoreNote={restoreNote}
                  permanentlyDeleteNote={
                    permanentlyDeleteNote
                  }
                  isTrash={activeSection === "trash"}
                />
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;