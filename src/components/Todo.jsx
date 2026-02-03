import { useState } from "react"

export function Todo({description, done, id, handleToggleDone, handleEditDescription}){
    const [editMode, setEditMode] =useState(false);
    const [editedDescription, setEditedDescription] = useState(description);

    const isInvalid = editedDescription.trim() == "";
    return (
    <div className="flex items-center justify-between px-4 py-3
                hover:bg-zinc-900 transition todo-padding">
        {editMode ? <div className="flex flex-col"><input required className={`flex-1 mr-4
    bg-zinc-900/80
    rounded-lg
    border
    px-3 py-2
    text-sm text-zinc-100
    placeholder-zinc-500
    focus:outline-none
    transition
    ${isInvalid ? "border-[red]" : "border-zinc-800"}
  `} value={editedDescription} onChange={(e)=>{setEditedDescription(e.target.value)}} />{isInvalid && (
        <h5 className="text-xs text-red-400 ml-2 text-pink-500 invalid">Description cannot be empty!</h5>
    )}</div> : <span className={`flex-1 ${done ? "line-through text-zinc-500" : ""}`}>{description}</span>}
        <div className="flex items-center gap-4 ml-4 text-sm text-zinc-400 w-[120px] justify-around">
            {editMode ? <button className="hover:text-zinc-200" onClick={()=>setEditMode(false)}>Cancel</button> : <input className="accent-zinc-400 scale-125" type="checkbox" checked={done} onChange={() =>{handleToggleDone(id)} }/>}
           {editMode ? <button className="hover:text-pink-400 disabled:text-zinc-600" disabled={editedDescription == ""} onClick={()=>{handleEditDescription(id, editedDescription); setEditMode(false)}}>Save</button> : <button disabled={done} className="hover:text-zinc-200" onClick={()=>setEditMode(!editMode)}>Edit</button>}
        </div>
    </div>)
}
