import { useEffect, useState } from "react"

const useTodo=()=>{
    const [filter,setFilter]=useState("all");
    const[todo,setTodo]=useState(()=>{
       const saved=localStorage.getItem("todo");
       return saved ? JSON.parse(saved) :[];
    });
    
    useEffect(()=>{
   localStorage.setItem("todo",JSON.stringify(todo));
  
    },[todo])
    
    const editItem=(id,newText)=>{
      const newTodo=todo.map((item)=>{
         if(item.id===id){
          return {...item,text:newText}
         }
         return item
      })
      setTodo(newTodo)
    }

    const filterTodo=todo.filter((item)=>{
      if(filter=== "active") return !item.completed;
      if(filter==="completed") return item.completed;
      return true;
    })
    const deleteItem=(id)=>{
       const newtodo=todo.filter((item)=>item.id!==id);
       setTodo(newtodo);

    }

    const addTodo=(text)=>{
      const newtodo = {
        id:Date.now(),
        text,
        completed:false
      };
      setTodo(prev => [...prev , newtodo]) 
      
    }

    const toggle=(id)=>{
       const newtodo=todo.map((item)=>{
          if(item.id===id)
          {
            return {...item,completed:!item.completed}
          }
          return item;
       })
       setTodo(newtodo);
    }

    const clear=()=>{
      setTodo([]);
    }

    return{todo,
        addTodo,
        deleteItem,
        toggle,
        filterTodo,
        setFilter,
        filter,
        editItem,
        clear
    }
}
export default useTodo;