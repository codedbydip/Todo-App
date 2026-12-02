import { useContext, useRef, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { TodoItemsContext } from "../store/todo-items-store";

const formatDate = (isoDate) => {
  const [year, month, day] = isoDate.split("-");
  return `${Number(day)}/${Number(month)}/${year}`;
};

function AddTodo() {
  /*const [todoName, setTodoName] = useState("");
  const [todoDate, setTodoDate] = useState("");*/
  const {addNewItem} = useContext(TodoItemsContext)
  const todoNameElement = useRef();
  const dueDateElement = useRef();
  const [error, setError] = useState("");

 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    const name = todoNameElement.current.value;
    const date = dueDateElement.current.value;

    if (!name.trim() || !date) {
      setError("Enter a todo and pick a due date.");
      return;
    }

    addNewItem(name.trim(), formatDate(date));

    todoNameElement.current.value = '';
    dueDateElement.current.value = '';
    // setTodoName("");
    // setTodoDate("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto mb-4 max-w-xl">
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 py-3">
        <input
          className="border rounded px-4 py-2 bg-white"
          type="text"
          placeholder="Enter todo here"
          // onChange={(e) => setTodoName(e.target.value)}
          // value={todoName}
          ref={todoNameElement}
        />

        <input
          className="border rounded px-4 py-2 bg-white"
          type="date"
          aria-label="Due date"
          // onChange={(e) => setTodoDate(e.target.value)}
          // value={todoDate}
          ref={dueDateElement}
        />

        <button
          type="submit"
          
          className="bg-green-500 text-white px-6 py-3 rounded-full hover:bg-green-600"
        >
          <IoMdAdd />
        </button>
      </div>

      {error && (
        <p role="alert" className="text-center text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}

export default AddTodo;