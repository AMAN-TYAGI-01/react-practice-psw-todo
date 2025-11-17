import { useState } from "react";

function Todo() {
  const [task, setTask] = useState("");    // Input ke liye
  const [tasks, setTasks] = useState([]);  // Tasks store karne ke liye

  function addTask(e) {
    e.preventDefault();                     // Page reload rokne ke liye
    if (!task) return;                      // Agar input empty ho to return
    setTasks([...tasks, task]);             // Task list me add karo
    setTask("");                            // Input clear karo
  }

  return (
    <div>
      <h1>Simple To-Do List</h1>
      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
