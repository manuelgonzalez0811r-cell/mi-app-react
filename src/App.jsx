import React, { useState, useEffect } from 'react';
import TodoForm from './Components/TodoForm';
import TodoList from './Components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [editingTask, setEditingTask] = useState(null); // <--- VITAL

  useEffect(() => {
    fetch('http://localhost:3000/tasks')
      .then(res => res.json())
      .then(data => setTodos(Array.isArray(data) ? data : []))
      .catch(err => console.error("Error al cargar:", err));
  }, []);

  const addTodo = (task) => {
    fetch('http://localhost:3000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    }).then(() => window.location.reload());
  };

  const deleteTodo = (id) => {
    fetch(`http://localhost:3000/tasks/${id}`, { method: 'DELETE' })
      .then(() => setTodos(todos.filter(t => t.id !== id)));
  };

  const updateTodo = (id, updatedData) => {
    fetch(`http://localhost:3000/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    }).then(() => {
      setEditingTask(null);
      window.location.reload();
    });
  };

  const prepareEdit = (task) => setEditingTask(task);
  const cancelEdit = () => setEditingTask(null);

  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>Mis Tareas</h1>
      <TodoForm 
        onAdd={addTodo} 
        editing={editingTask} 
        onUpdate={updateTodo} 
        onCancel={cancelEdit} 
      />
      <TodoList 
        todos={todos} 
        onDelete={deleteTodo} 
        onEdit={prepareEdit} 
      />
    </div>
  );
}

export default App