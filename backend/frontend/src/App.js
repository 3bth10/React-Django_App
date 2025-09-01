import './App.css';
import {useState , useEffect} from 'react';
import TaskList from './pages/tasklist';
import Navbar  from './components/navbar';
import {  Route,  Routes  } from 'react-router-dom';
import Createtask from './pages/createtask';
import Footer from './components/footer';

import Task from './pages/task';


function App() {
  const [tasks, setTasks] = useState([]);
  
  const [update, setupdate] = useState(false);

  useEffect(() => {
    getTasks()
   
  }, [update]);

  const refresh = () => {
    setupdate(!update);
    console.log("refreshed")
  };

  const getTasks = async () => {
    let res = await fetch('http://127.0.0.1:8000/api/tasks/');
    let data = await res.json();
    setTasks(data);
    
  }
 
  return (

  <div className="App"> 
  <title>Task Manager</title>
  <Navbar />

      <Routes className="routes">
          <Route path="" exact  element={<TaskList tasks={tasks}  refresh={refresh}  />}/>
          <Route path="/createTask"  element={<Createtask  />}/>
          <Route path="/task/:id/"  element={<Task refresh={refresh} />}/>

      </Routes>
      <Footer/>
 </div>
  )
}

export default App;
