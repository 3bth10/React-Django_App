import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';



export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setemail] = useState('');
  const [password, setPassword] = useState('');
  const [load, setLoad] = useState(false);

  const dell = async (e) => {
    e.preventDefault();
    setLoad(true); 

      const res = await fetch("http://127.0.0.1:8000/api/createuser/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email , password }),
      });
      
      const data = await res.json();
      
      console.log(data)
        setUsername('');
        setPassword('');
        if(res.ok){
           navigate('/login')
        }else{
          alert('Enter passwrd or username currectely')
        }
       
    

    setLoad(false); 
    
  };

  return (
    <div className='w-75 m-auto'>
      <h1 className='text-center color-page fw-bold'>Sign up</h1>
      <form className='row login-form justify-content-center align-item-cneter mt-5 pb-3 pt-5 text-light' onSubmit={dell}>
        <input className='form-control mb-3 bg-transparent '
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={load}
        />
           <input className='form-control mb-3 bg-transparent '
          type="email"
          placeholder="Enter you Email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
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
          {load ? 'Sign in...' : 'Sign'}
        </button>
      </form>
      <div>
        <p className=' text-center text-white'>you have an account <Link to='/login' className='color-page'>Login</Link></p>
      </div>
    </div>
  );
}
