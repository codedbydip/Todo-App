import { createContext,useReducer } from "react";
export const TodoItemsContext = createContext([]);

const todoItemsReducer = (currTodoItems, action) => {
  let newTodoItems = currTodoItems;
  if (action.type === "NEW_ITEM") {
    newTodoItems = [
      ...currTodoItems,
      { name: action.payload.itemName, dueDate: action.payload.itemDate },
    ];
  } else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter(
      (item) => item.name !== action.payload.itemName,
    );
  }
  return newTodoItems;
};
const TodoItemsContextProvider = ({children}) => {
    const InitialtodoItems = [
    {
      name: "Learn React",
      dueDate: "26/11/2026",
    },
    {
      name: "Learn Tailwind",
      dueDate: "27/11/2026",
    },
    {
      name: "Learn Java Script",
      dueDate: "7/12/2026",
    },
  ];

  // const [todoItems, setTodoItems] = useState(InitialtodoItems);
  const [todoItems,dispatchTodoItem] = useReducer(todoItemsReducer,[]);

  const addNewItem = (itemName, itemDate) => {
    if (!itemName.trim() || !itemDate.trim()) {
      return;
    }

    /*const newTodoItem = {
      name: itemName,
      dueDate: itemDate,
    };*/
    const newItemAction = {
      type : 'NEW_ITEM',
      payload:{
        itemName,
        itemDate
      }
    };
    dispatchTodoItem(newItemAction);

    // setTodoItems([...todoItems, newTodoItem]);
    // setTodoItems((curr) => [...curr,newTodoItem]);
  };

  const removeItem = (todoName) => {
    const deleteAction = {
      type : 'DELETE_ITEM',
      payload : {
        itemName : todoName
      }
    }
    // const newTodoItems = todoItems.filter((item) => item.name !== todoName);
    dispatchTodoItem(deleteAction);

    // setTodoItems(newTodoItems);
  };
  return <TodoItemsContext.Provider value={{
        todoItems ,
        addNewItem, 
        removeItem 
        }}>{children}</TodoItemsContext.Provider>
}
export default TodoItemsContextProvider;
