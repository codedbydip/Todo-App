import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import AppName from "./components/AppName";
import TodoItemsContextProvider from "./store/todo-items-store";

function App() {
  return (
    <>
      <TodoItemsContextProvider>
        <AppName></AppName>
        <TodoItems />
        <WelcomeMessage />
      </TodoItemsContextProvider>
    </>
  );
}

export default App;
