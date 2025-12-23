import { useState } from "react";

function TodoApp() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    const value = input.trim();
    if (!value) return;
    if (todos.includes(value)) return;

    setTodos(prev =>
      [...prev, value].sort((a, b) =>
        a.localeCompare(b, undefined, { sensitivity: "base" })
      )
    );

    setInput("");
  };

  const deleteTodo = (index) => {
    setTodos(prev => prev.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        type="text"
        value={input}
        placeholder="Enter a task"
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={todo}>
            {todo}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
