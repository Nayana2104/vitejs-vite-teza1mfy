import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const [nextId, setNextid] = useState(1);

  function addTodo() {
    if (text.trim() === '') return;
    setTodos((todos) => [
      ...todos,
      { id: nextId, title: text, completed: false },
    ]);
    setText(() => '');
    setNextid((prev) => prev + 1);
  }
  function toggleTodo(id) {
    setTodos((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }
  function clearDone() {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }
  const filteredTodo = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'done') return todo.completed;
    return true;
  });
  const itemsList = todos.filter((t) => !t.completed).length;
  return (
    <div className="box1">
      <h2>My Todo</h2>
      <div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your task"
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button
          onClick={() => {
            setFilter('done');
          }}
        >
          Done
        </button>
      </div>
      <ul>
        {filteredTodo.map((todo) => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.title}</span>
            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
      <footer className="footer-content">
        <p>{itemsList} left</p>
        <button onClick={clearDone}>Clear done</button>
      </footer>
    </div>
  );
}

export default App;
