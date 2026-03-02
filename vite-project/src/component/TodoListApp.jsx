import React, { useState } from "react";

function TodoListApp() {
  const [todoList, setTodoList] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChangeInput = (event) => {
    setNewTask(event.target.value);
  };

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTodoList([...todoList, newTask]);
    setNewTask("");
  };

  const deleteTask = (indexToRemove) => {
    setTodoList(todoList.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="bg-slate-900 w-full min-h-screen overflow-hidden pt-10 box-border">
      <div className="flex flex-col gap-2 bg-slate-800 w-xl h-auto  justify-center items-center shadow-xl rounded-2xl m-auto  overflow-hidden pt-5 pb-15">
        <h2 className="text-white text-3xl font-bold text-center pb-3">
          My-Todo List 📝
        </h2>
        <input
          type="text"
          value={newTask}
          placeholder="Enter your task..."
          onChange={handleChangeInput}
          className="bg-white w-2/3 px-5 py-2 h-auto rounded-md"
        />
        <button
          className="bg-indigo-600 hover:bg-indigo-700 w-2/3 py-1.5 rounded-xl ml-1 text-white text-xl mt-2 cursor-pointer transition-all duration-200"
          onClick={addTask}
        >
          Add Task
        </button>

        {todoList.length !== 0 && (
          <ul className="bg-slate-700 p-6 rounded-md mt-2 transition-all duration-200">
          {todoList.map((task, index) => {
            return (
              <li
                key={index}
                className="bg-slate-100 text-slate-800 mt-2 w-100 py-2 pl-4 text-2xl flex justify-between items-start" 
              >
                <div className="wrap-break-word">
                {task}
                </div>
                <button
                  className="bg-red-500 hover:bg-red-600 text-white rounded-md px-2 mr-5 h-10 cursor-pointer transition-all duration-200 text-xl shrink-0"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
        )}       
      </div>
    </div>
  );
}

export default TodoListApp;
