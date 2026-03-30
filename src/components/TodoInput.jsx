import { useState } from "react";
import "./components.css";

function TodoInput({ handleInput }) {
  const [todo, setTodo] = useState("");

  return (
    <div className="shadow-xl shadow-black flex input-field border-2 overflow-hidden backdrop-blur-md">
      <input
        type="text"
        placeholder="Enter a task...."
        className="bg-white p-4 text-black mx-0 flex-11/12 "
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        required
      />
      <button
        className="bg-teal-500 send-btn "
        onClick={() => {
          if(!todo) return 
          handleInput(todo);
          setTodo('')
        }}
      >
        <i className="fa-solid fa-plus"></i>
      </button>
    </div>
  );
}

export default TodoInput;
