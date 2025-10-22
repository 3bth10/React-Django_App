import { useEffect, useState } from "react";
import { useNavigate  } from "react-router-dom";


const CreateTask = ({ refresh }) => {
const goTo = useNavigate();


const [task, setTask] = useState("");
useEffect(() => {
}, [task])

const handleSubmit = async (e) => {
    
    e.preventDefault();
    const token = localStorage.getItem('accessToken')
   const response = await fetch('http://127.0.0.1:8000/api/createtask/',{
    method : 'POST',
    headers: {
        'Content-Type': 'application/json',
        "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({"task": task})
   })
   const data = await response.json(); 
  setTask("");
  goTo('/');
  
}

  return (
    <div className="create-task mb-5 ">
      <h2>Create Task</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Task title" value={task} onChange={(e) => setTask(e.target.value )} />
        <button type="submit">Create</button>
      </form>
    </div>
  )
}
export default CreateTask;
