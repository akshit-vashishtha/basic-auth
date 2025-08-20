import React from 'react'
import { Link } from 'react-router-dom'
export default function App() {
  return (
    <div className='w-screen h-screen bg-amber-50 flex justify-center items-center gap-5'>
      <Link to="/login">
        <button className='text-2xl bg-amber-300 h-12 w-30 rounded-2xl'>Login</button>
      </Link>
      <Link to="/signup">
        <button className='text-2xl bg-amber-300 h-12 w-30 rounded-2xl'>Signup</button>
      </Link>
      
    </div>
  )
}
