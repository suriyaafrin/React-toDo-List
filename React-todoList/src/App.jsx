import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (input === "") return;

    setTodos([...todos, input]);
    setInput("");
  };
  const handleDelete = (indexToDelete) => {
    const newList = todos.filter((_, index) => index !== indexToDelete);
    setTodos(newList);
  };
  return (
    <>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <div className="container">
        <div className="inner">
          <h1>My Todo List</h1>
          <div className="input-row">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter Task"
            />
            <button onClick={handleAdd}>Add</button>
          </div>
          <div className="todo-list">
            {" "}
            {todos.map((todo, index) => (
              <p key={index} className="todo-item">
                {todo}
                <span onClick={() => handleDelete(index)}>
                  <i className="fa-solid fa-trash"></i>
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
export default App;
