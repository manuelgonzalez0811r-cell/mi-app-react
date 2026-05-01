import { useState, useEffect } from "react";

export default function TodoForm({ onAdd, editing, onUpdate, onCancel }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editing) setTitle(editing.title);
    else setTitle("");
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editing) {
      onUpdate(editing.id, { title });
    } else {
      onAdd({ title, completed: false });
    }
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        placeholder="¿Qué hay que hacer?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ padding: '10px', width: '250px' }}
      />
      <button type="submit" style={{ padding: '10px', marginLeft: '10px' }}>
        {editing ? "Guardar" : "Agregar"}
      </button>
      {editing && (
        <button type="button" onClick={onCancel} style={{ marginLeft: '10px', color: 'red' }}>
          X
        </button>
      )}
    </form>
  );
}
