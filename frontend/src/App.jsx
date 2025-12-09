import { useState } from "react";

const App = () => {
  const [notes, setNotes] = useState([
    { id: 1, content: "Learn React" },
    { id: 2, content: "Build a Notes App" },
    { id: 3, content: "Master JavaScript" },
  ]);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const filtered = notes.filter((n) =>
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (editId) {
      setNotes(notes.map((n) => (n.id === editId ? { ...n, content: input } : n)));
      setEditId(null);
    } else {
      setNotes([...notes, { id: Date.now(), content: input }]);
    }
    setInput("");
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const handleEdit = (note) => {
    setEditId(note.id);
    setInput(note.content);
  };

  return (
    <div >
      <h1>Notes</h1>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter note..."
        />
        <button>
          {editId ? "Update" : "Add"}
        </button>
        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setInput("");
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filtered.length === 0 ? (
          <p>No notes found</p>
        ) : (
          filtered.map((note) => (
            <li
              key={note.id}
            >
              <span>{note.content}</span>
              <div>
                <button
                  onClick={() => handleEdit(note)}
                >
                  Edit
                </button>
                <button onClick={()=>handleDelete(note.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default App;
