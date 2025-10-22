import React from 'react'
import { Link  , Route ,Routes } from 'react-router-dom'

function Navbar() {
  return (
    <div className='navbar'>
      <span>Task Manager</span>
      <Link to="/">Home</Link>
      <Link to="/createTask">Create Task</Link>
      <Link to="/logout">logout</Link>
    </div>
  )
}

export default Navbar;
  