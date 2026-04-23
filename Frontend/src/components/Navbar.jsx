import React from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import { useContext } from 'react'
import { BsShieldLock } from "react-icons/bs";



function Navbar() {
  let { token } = useContext(AuthContext);
  // console.log("token:", token);


  return (
    <div className='flex justify-between items-center py-5 px-5 bg-[#FFFFFF] text-gray-800 text-lg font-medium border-b'>
      <div className=' flex items-center gap-2'>
        <BsShieldLock className='size-7'/>
        <Link to="/" className='text-3xl font-bold text-gray-900'>Authify</Link> 
      </div>
      
      <div className='flex gap-5 font-medium items-center'>
        {token ? <Link to="/profile">Profile</Link> : <Link to="/login">Login</Link>}
        {token ? null : <Link to="/login">Register</Link>}
        {/* {token ? <Link to="/profile">Profile</Link> : <Link to="/login">Sign Up</Link>} */}
        {token ? <div className='h-9 w-9 bg-black rounded-full'></div> : null}
      </div>
    </div> 
  )
} 

export default Navbar
