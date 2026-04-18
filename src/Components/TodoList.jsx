import "./components.css";
import useTodo from "../hooks/useTodo";
import { useState } from "react";
const TodoList=({todo,deleteItem,toggle,filter,setFilter,filterTodo,editItem,clear})=>{
const [newText,setNewtext]=useState("");
const [editingId,setEditingId]=useState(null);
    return(
        <div className="todo-item">
        <>
        <div className="filters">
        <button className={filter==="all" ? "active-filter":""}
        onClick={() => setFilter("all")}>All</button>
        <button className={filter==="active" ? "active-filter":""}
        onClick={() => setFilter("active")}>Active</button>
        <button className={filter==="completed" ? "active-filter":""}
        onClick={() => setFilter("completed")}>Completed</button>
      </div>
        <ul>
        {filterTodo.map((task)=>{
          return <li key={task.id} 
          className={task.completed ? "completed-task" : ""}>
          <input type="checkbox" checked={task.completed} onChange={()=>toggle(task.id)}></input>  
            <span className="task-text">{task.text}</span>
          
          {editingId===task.id ?(
            <>
            <input
            type="text"
            placeholder="Edit Task"
            value={newText}
            onChange={(e)=>{setNewtext(e.target.value)}}
            >
            </input>
            <button
            onClick={()=>{editItem(task.id,newText);setEditingId(null)}}
            >
              Save
            </button>
            </>
          ):
          <>
          <button
          onClick={()=>{setEditingId(task.id);setNewtext(task.text)}}
          >
            Edit
          </button>
          </>
          }
          <button className="delete-btn" onClick={()=>deleteItem(task.id)}>Delete</button>
          </li>
        })}
       </ul>
       {todo.length > 0 && <button className="clear-btn" onClick={clear}>Clear All</button>}
       <div className="stats">
      {todo.length === 0 && <p>No tasks yet</p>}
       <p>Total: {todo.length}</p>
       <p>Completed: {todo.filter(t => t.completed).length}</p>
       
       
       </div>
       
       
    </>
    </div>
    )
}

export default TodoList;