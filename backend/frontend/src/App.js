import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css';
import {useState , useEffect} from 'react';
import TaskList from './pages/tasklist';
import Navbar  from './components/navbar';
import {  Route,  Routes  } from 'react-router-dom';
import Createtask from './pages/createtask';
import Footer from './components/footer';
import Task from './pages/task';
import Logout from './pages/auth/logout';
import Login from './pages/auth/login';
import SingUP from './pages/auth/singUp'
function App() {
  const [tasks, setTasks] = useState([]);
  
  const [update, setupdate] = useState(false);
  const token = localStorage.getItem('accessToken')

  useEffect(() => {
  console.log('gettask')     
      getTasks()

  }, [update]);

  const refresh = () => {
    setupdate(!update);
  }

  
    const getTasks = async () => {
    let res = await fetch('http://127.0.0.1:8000/api/tasks/' ,{
      method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },});
    let data = await res.json();
    setTasks(data);
    
  }
 
 
  return (

  <div className="App text-center w-100 pt-5 pb-5 m-auto "> 
  <title>Task Manager</title>
  <Navbar />
      <Routes className="routes ">
          <Route path="/" element={<TaskList tasks={tasks}  refresh={refresh}  />}/>
          <Route path="/createTask"  element={<Createtask  />}/>
          <Route path='/task' element={<Task token={token}/>}/>
          <Route path="/logout"  element={<Logout />}/>
          <Route path="/login"  element={<Login/>}/>
          <Route path="/singup"  element={<SingUP/>}/>
      </Routes>
     
 </div>
  )
}

export default App;
