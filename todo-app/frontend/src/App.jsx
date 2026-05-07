import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const [todos, setTodos] = useState([]);

  const getTodos = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/todos"
      );

      const data = await response.json();

      setTodos(data);
    } catch (err) {
      console.error(err.message);
    }
  };

  const addTodo = async () => {
    if (!text || !date) return;

    try {
      await fetch("http://localhost:5000/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          task_date: date,
        }),
      });

      setText("");
      setDate("");

      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  // DELETE TODO
  const deleteTodo = async (id) => {
    try {
      await fetch(
        `http://localhost:5000/todos/${id}`,
        {
          method: "DELETE",
        }
      );

      getTodos();
    } catch (err) {
      console.error(err.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="container">
      <div className="planner-card">

        <h1>My Planner</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Task..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button onClick={addTodo}>
            Add
          </button>
        </div>

        <div className="task-container">
          {todos.map((todo) => (
            <div className="task-card" key={todo.id}>

              <div>
                <h3>{todo.text}</h3>

                <p>
                  {todo.task_date}
                </p>
              </div>

              <button
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;