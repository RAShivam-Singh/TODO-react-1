import AppName from "./component/AppName";
import AppTodo from "./component/AddTodo";
import TodoItem1 from "./component/TodoItm1";
import TodoItem2 from "./component/ToodoItem2";
import "./App.css";

function App() {
  return (
    <center class='todo-container'>

      <AppName></AppName>

      <AppTodo></AppTodo>
      <div className="item-container">
        <TodoItem1></TodoItem1>

        <TodoItem2></TodoItem2>
      </div >

    </center>


  )
}

export default App;