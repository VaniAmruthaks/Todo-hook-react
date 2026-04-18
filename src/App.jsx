import "./index.css";
import TodoInput from "./Components/TodoInput"
import TodoList from "./Components/TodoList"
import useTodo from "./hooks/useTodo";
function App() {
  const {todo,addTodo,deleteItem,toggle,filterTodo,setFilter,editItem,filter,clear}=useTodo();

  return (
    <div className="container">
      <TodoInput addTodo={addTodo}/>
      <TodoList todo={todo} deleteItem={deleteItem} toggle={toggle} filterTodo={filterTodo} setFilter={setFilter} editItem={editItem} filter={filter} clear={clear}/>
    </div>
  )
}

export default App
