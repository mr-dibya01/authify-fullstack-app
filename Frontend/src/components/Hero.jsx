import React from 'react'
import { Navigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

function Hero() {
  let { navigate } = useContext(AuthContext);

  return (
    <div className='py-20 text-center text-gray-800'>
      <div className='container mx-auto px-4'>
        <h1 className='text-4xl font-bold mb-4 text-[#111827]'>Manage Your Account Securely</h1>
        <p className='text-lg mb-8 text-[#111827]'>A modern authentication system where you can create an account, login securely, and manage your personal profile..</p> 
        <div className='flex items-center justify-center gap-8  '>
          <button onClick={() => navigate('/profile')} className='bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full shadow-lg transition'>
            Get Started
          </button> 
          <button className='bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-full shadow-lg transition outline'>
            Sign In
          </button>
        </div> 
      </div>
    </div>
  )
}

export default Hero
