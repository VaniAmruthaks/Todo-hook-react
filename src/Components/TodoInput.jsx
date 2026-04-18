import { useState } from "react";
import "./components.css"
const TodoInput=({addTodo})=>{
    
    const [newtext,setNewtext]=useState("");
    
    const handleAdd=(newtext)=>{
      if(!newtext.trim()) return;
      addTodo(newtext);
      setNewtext("")  ;
    }
    return(
      <>
      <h1>Todo App</h1>
    <div className="input-container">
    
     <input
     type="text"
     placeholder="Add new task"
     value={newtext}
     onChange={(e)=>setNewtext(e.target.value)}
     
     >
     </input>
     <button onClick={()=>handleAdd(newtext)}>Add</button>

    </div>
</>
)
}
export default TodoInput;