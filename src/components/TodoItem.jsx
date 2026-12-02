import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { TodoItemsContext } from "../store/todo-items-store";
function TodoItem({ todoName, todoDate}) {
  const {removeItem} = useContext(TodoItemsContext)
  return (
    <tr>
      <td className="px-4 py-3">{todoName}</td>

      <td className="px-4 py-3">{todoDate}</td>

      <td className="px-4 py-3">
        <button 
        className="bg-red-500 text-white px-4 py-2 rounded-full"
        onClick={() => removeItem(todoName)}
        >
          <MdDelete />
        </button>
      </td>
    </tr>
  );
}

export default TodoItem;