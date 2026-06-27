// yaha pe maine usestate ko import kiya kyu ki usestate se through  hi hm   email and passord ko frontend se le rhe hain or usko store kra rhe hain
import { useState } from "react";

import axios from "axios";
function Login() {
  // yanha pe maine phle frontend se data lene ke liye state main store kraya jab koi user placeholder main email and password ko fill karega to o aakar  is state main store ho jayega
  const[email, setEmail]= useState("");
  const[password , setPassword]= useState("");


  const API_URL = import.meta.env.VITE_API_URL;


  const handleLogin =async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${API_URL}/api/auth/login` ,
        {
          email,
          password
        }
      );
      
    } catch (error) {

      console.log(error.response.data);
      
    }


    
  }

  return (

    <div className="items-center justify-items-center h-screen mt-60 mb-60">
      <div className="bg-sky-400 p-8 rounded-xl shadow-xl w-96">
    <form  onSubmit={handleLogin} className="flex  flex-col ">
      <h2 className="text-center text-2xl font-bold mb-4">Login</h2>

      <input 
       type="email"
       placeholder="Enter your email"
       value={email}
       onChange={(e)=> setEmail(e.target.value)}
       className="border border-pink-200 focus:outline-none hover:border-emerald-400 p-0.5 rounded-md" />

      <br />
      <br />

      <input
      type="password"
      placeholder="Enter your password" 
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      className=" border border-pink-200 focus:outline-none hover:border-emerald-400 p-0.5 rounded-md"/>

      <br />
      <br />

      <button 
      className="w-fit self-center text-base font-bold bg-pink-800 hover:bg-pink-300 px-3 py-2 rounded-md cursor-pointer "
      type="submit">Login</button>
    </form>
    </div>
    </div>
  );
}
export default Login;
