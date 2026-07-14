import "./App.css";
import AppName from "./component/AppName";
import AddTodo from "./component/AddTodo";
import TodoItem1 from "./component/TodoItem1";
import TodoItem2 from "./component/TodoItem2";

function App() {
  return (
    <div className="App">
    <center className="todo-app">
      <AppName />
      <AddTodo />
      <div className = "items-container">
        <TodoItem1 />
        <TodoItem2 />
      </div>
    </center>
    </div>
  );
}

export default App;
