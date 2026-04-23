import React from 'react'
import { assets } from "../assets/asset.js"
import { EyeOff, Eye } from "lucide-react"
import { useState } from 'react'
import GoogleLoginButton from '../components/GoogleLoginButton.jsx'


function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className='mt-8 mx-20 h-[80vh] overflow-hidden rounded-lg flex gap-2'>
      <img src={assets.lightHouse} alt="lightHouse_image" className='w-[70%]'/>
      <form className='w-[30%] px-4'>
        <h1 className='text-2xl text-center mt-6'>Create Your Account</h1>
        <div className='mt-6'>
          <label htmlFor="login" className='text-sm text-gray-800 pl-2'>Email or Phone Number</label>
          <input type="text" className='w-full h-9 rounded bg-gray-200 px-2 py-5 outline-none text-black tracking-wide' id='login' placeholder='Email or phone number'/>
        </div>
        <div className='mt-6'>
          <label htmlFor="login" className='text-sm text-gray-800 pl-2'>Password</label>
          <div className='flex items-center gap-2 bg-gray-200 px-2 rounded'>
            <input type={ showPassword ? "text" : "password"} className='w-full h-9 outline-none bg-transparent py-5 text-black tracking-wide' id='login' placeholder='Enter Password'/>
            <div className='hover:cursor-pointer' onClick={() => setShowPassword(!showPassword)}>
              { showPassword ? <Eye /> : <EyeOff/> }
            </div>
          </div>
        </div>
        <div className='flex justify-between mt-7 text-gray-800'>
          <div className='flex items-center gap-1 px-1'>
            <input type="checkbox" id='Remember'/>
            <label htmlFor='Remember'>Remember me</label>
          </div>
          <p>Forgot Password?</p>
        </div>
        <button type='submit' className='bg-blue-500 text-center text-white text-lg w-full py-1 rounded mt-3'>Sign in</button>

        <hr className='my-8'/>
        <GoogleLoginButton />
      </form>
    </div>
  )
}

export default Login
