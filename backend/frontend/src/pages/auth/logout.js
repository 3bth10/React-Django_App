import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Logout() {

   const  Nav = useNavigate()

    const out = ()=>{
        localStorage.clear()
        console.log(
            'is loguing out now .... '
        )
        Nav('/')
        window.location.reload()

    }
  return (
    <div className='text-center mt-5 mb-5 p-5'>
    <h2>do you want logout ?</h2>
    <button className='bg-danger btn w-100 mt-5' onClick={out}>out</button>
    </div>
  )
}
