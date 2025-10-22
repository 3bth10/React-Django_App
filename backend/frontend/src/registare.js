import React from 'react'
import {  Route,  Routes  } from 'react-router-dom';
import Logout from './pages/auth/logout';
import Login from './pages/auth/login';
import SingUP from './pages/auth/singUp'
import CreateTask from './pages/createtask';
import TaskList from './pages/tasklist';
import Task from './pages/task';
import App from './App';
import NotFound from './pages/auth/notFound';
import Footer from './components/footer';

function Registare() {
   const token = localStorage.getItem('accessToken');
  return (
    <>
    <div>
        <Routes className="routes ">
          <Route path="/logout"  element={<Logout />}/>
          <Route path="/login"  element={<Login/>}/>
          <Route path="/singup"  element={<SingUP/>}/>
          <Route path="*"  element={<NotFound/>}/>
          {token ? <><Route path="/"  element={<App/>}/>
          <Route path="/" element={<TaskList  />}/>
          <Route path="/createTask"  element={<CreateTask />}/>
          <Route path={`/task/:id`} element={<Task token={token}/>}/> </>: <Route path="/"  element={<Login/>}/> }
      </Routes>
      
    </div>
     <Footer/>
    </>
    
  )
}

export default Registare
