import AddTodo from "./AddTodo";
import TodoItem from "./TodoItem";
import { TodoItemsContext } from "../store/todo-items-store";
import { useContext } from "react";

const TodoItems = () => {
  const {todoItems} = useContext(TodoItemsContext)
  
  return (
    
    <div className="container mx-auto">
      <AddTodo />

      <table className="table-auto mx-auto">
        <tbody>
          {todoItems.map((items) => (
            <TodoItem
              key={items.name}
              todoName={items.name}
              todoDate={items.dueDate}
             
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TodoItems;