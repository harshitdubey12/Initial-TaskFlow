import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState([]);

  function addtask() {
    if (!text.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: text,
        done: false
      }
    ]);

    setText("");
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.done;
    if (filter === "completed") return task.done;
    return true;
  });

  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}>
      <h1>Taskflow</h1>

      <input
        value={text}
        placeholder="Add task"
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addtask}>Add</button>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            <span
              onClick={() =>
                setTasks(
                  tasks.map(t =>
                    t.id === task.id
                      ? { ...t, done: !t.done }
                      : t
                  )
                )
              }
              style={{
                textDecoration: task.done ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {task.text}
            </span>

            <button
              onClick={() =>
                setTasks(tasks.filter(t => t.id !== task.id))
              }
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
