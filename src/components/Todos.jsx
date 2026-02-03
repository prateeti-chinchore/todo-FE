import { useEffect, useState, useCallback } from "react";
import {Todo} from './Todo'
export function Todos(){
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        fetch("http://localhost:8080/todos")
        .then(result => result.json())
        .then((r)=> setTodos(r))
        .finally(()=>setLoading(false))
    }, [])

    function handleToggleDone(todoID){
        const updatedTodos = todos.map((todo)=>todo.id == todoID ? {...todo, done : !todo.done} : todo)
        const updatedTodo = updatedTodos.find((todo)=>todo.id == todoID)
        setTodos(updatedTodos)

        fetch(`http://localhost:8080/todo/${todoID}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json",},
            body: JSON.stringify(updatedTodo)
        }).then(r => r.json())
        .then(() => {}) // re-update not required due to optimistic approach
        .catch(err=> setTodos(todos))

    }

    //     const memohandleToggleDone = useCallback((todoID) =>{
    //     const updatedTodos = todos.map((todo)=>todo.id == todoID ? {...todo, done : !todo.done} : todo)
    //     const updatedTodo = updatedTodos.find((todo)=>todo.id == todoID)
    //     setTodos(updatedTodos)

    //     fetch(`http://localhost:8080/todo/${todoID}`, {
    //         method: "PUT",
    //         headers: {"Content-Type": "application/json",},
    //         body: JSON.stringify(updatedTodo)
    //     }).then(r => r.json())
    //     .then(() => {}) // re-update not required due to optimistic approach
    //     .catch(err=> setTodos(todos))

    // },[])

    function handleEditDescription(todoID, newDescription){
        const updatedTodos = todos.map((todo)=>todo.id == todoID ? {...todo, description : newDescription} : todo)

        const updatedTodo = updatedTodos.find((todo)=>todo.id == todoID)
        setTodos(updatedTodos)

        fetch(`http://localhost:8080/todo/${todoID}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json",},
            body: JSON.stringify(updatedTodo)
        }).then(r => r.json())
        .then(() => {}) // re-update not required due to optimistic approach
        .catch(err=> setTodos(todos))

    }

if (loading){
    return <h3>Loading...</h3>
}

    return (
        // <ul className="flex flex-col divide-y divide-zinc-800 list-none">
        //     {todos.map((todo) => {
        //     return <li key={todo.id}>
        //         <Todo description={todo.description} done={todo.done} id={todo.id} handleToggleDone={handleToggleDone} handleEditDescription={handleEditDescription}/>
        //     </li>
        //     })
        //     }

        // </ul>

        <ul className="flex flex-col divide-y divide-zinc-800 list-none">
            {todos.map((todo) => {
                return <li key={todo.id}>
                            <Todo description={todo.description} done={todo.done} id={todo.id} handleToggleDone={handleToggleDone} handleEditDescription={handleEditDescription}/>
                        </li>
                        })
            }

        </ul>
    )
}

