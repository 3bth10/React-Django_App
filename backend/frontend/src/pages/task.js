import { useEffect, useState } from 'react'
import {  useNavigate, useParams } from 'react-router-dom';

const Task = ({ refresh , token }) => {
    const { id } = useParams();
    const [task , setTask ] = useState({})

    const goTo = useNavigate()

    const getTask = async () => {
    let res = await fetch(`http://127.0.0.1:8000/api/tasks/${id}/`);
    let data = await res.json();
    setTask(data);
  };

  useEffect ( ( ) => {
      getTask()
  },[getTask])
  
const updateTask = async (e) =>{
  e.preventDefault();
  let res = await fetch(`http://127.0.0.1:8000/api/update/${id}/`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({task:e.target[0].value})
  });
  let data = await res.json();
  if(res.ok){
      goTo('/' )
      
  }
}
  return (
    <div className='task'>
        
        <h3>{task.task}</h3>
        <p>{task.date}</p>
        <form onSubmit={updateTask}>
           <input placeholder='update'  />
        <button type='submit'>Update</button>
        </form>
       
        

    </div>
  )
}

export default Task;