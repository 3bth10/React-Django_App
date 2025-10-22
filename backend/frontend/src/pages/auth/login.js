import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';



export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [load, setLoad] = useState(false);

  const dell = async (e) => {
    e.preventDefault();
    setLoad(true); 

    try {
      const res = await fetch("http://127.0.0.1:8000/api/token/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      
      const data = await res.json();

      if (data.access) {
        localStorage.setItem('accessToken', data.access);
        setUsername('');
        setPassword('');
        navigate('/')
      } else {
        alert('Please try again...');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong...');
    }

    setLoad(false); 
    window.location.reload()
  };

  return (
    <div className='w-75 m-auto'>
      <h1 className='text-center color-page fw-bold'>Login</h1>
      <form className='row login-form justify-content-center align-item-cneter mt-5 pb-3 pt-5 text-light' onSubmit={dell}>
        <input className='form-control mb-3 bg-transparent '
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={load}
        />

        <input
        className='form-control mb-3 bg-transparent '
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={load}
        />

        <button className='btn mt-3 w-50' type="submit" disabled={load}>
          {load ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <div>
        <p className=' text-center text-white'>if you don't have an account please <Link to="/singup" className='color-page'>register</Link></p>
      </div>
    </div>
  );
}
