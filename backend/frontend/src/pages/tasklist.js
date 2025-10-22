import React from 'react'
import { Link } from 'react-router-dom';
import CreateTask from './createtask';


const TaskList = ({ tasks , refresh}) => {

      const deleteTask = async (id) => {
      let res = await fetch(`http://127.0.0.1:8000/api/delete/${id}/` , {
          method : "DELETE"
      });
      let data = await res.json();
      if(res.ok){
          refresh()
      }
    };

  return (
    < >  
    <CreateTask refresh={refresh} />
     <div className='tasks w-100 m-auto pt-5 pb-5 ' >
      <h2>📃 Tasks List</h2>
      <ul>
        {tasks.map((task) => (
          <div key={task.id} className='task'>
            <li className=''> <Link to={`/task/${task.id}`}>{task.task}</Link></li>
          <li key={task.id} className=''>
            <span className='task-date'>{task.date.slice(0, 10)}</span>
            <div className='button-task'>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
              <button > <Link to={`/task/${task.id}`}>Update</Link></button>
            </div>
          </li>
          </div>
    
         
        ))}
      </ul>
    </div>
    </>
  
  )
}
export default TaskList;
