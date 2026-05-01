import React from 'react';

export default function TodoList({ todos, onDelete, onEdit }) {
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {Array.isArray(todos) && todos.length > 0 ? (
        todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: '10px', borderBottom: '1px solid #ccc', padding: '5px' }}>
            <span style={{ marginRight: '20px' }}>{todo.title}</span>
            <button onClick={() => onEdit(todo)} style={{ marginRight: '5px' }}>Editar</button>
            <button onClick={() => onDelete(todo.id)} style={{ color: 'red' }}>Eliminar</button>
          </li>
        ))
      ) : (
        <p>No hay tareas pendientes.</p>
      )}
    </ul>
  );
}

