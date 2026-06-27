import { useState } from "react";
import axios from "axios";

function Register (){

const [name , setName] = useState("");
const [email , setEmail] = useState("");
const [password , setPassword] = useState("");

const API_URL = import.meta.env.VITE_API_URL;

const handleRegister = async (e)=>{
   e.preventDefault();

   console.log("Handle Register Called");

   try {

    const response = await axios.post(
       `${API_URL}/api/auth/register`,

       {
        name , 
        email , 
        password
       }
    );
    
   } catch (error) {
    console.log(error.respone.data);
    
   }
};
    return(
        
        <div className="items-center justify-items-center  h-screen mt-60 mb-60">
        <div className="bg-sky-400 m-8  rounded-xl shadow-xl w-96">
        <form onSubmit={handleRegister} className="flex flex-col" >
         <h2 className=" text-center text-2xl mb-4 font-bold">Register</h2>

        <input
        type= "name"
        placeholder="Enter your name"
        value= {name}
        onChange={(e)=> setName(e.target.value)}
        className="border border-pink-200 focus:outline-none  hover:border-emerald-400 p-0.5  rounded-md text-sm "
       />

       <br/>
       <br/>

       <input
       type="email"
       placeholder="Enter your email"
       value={email}
       onChange={(e)=>setEmail(e.target.value)}
       className="border border-pink-200 focus:outline-none  hover:border-emerald-400 p-0.5  rounded-md text-sm "
       />

       <br/>
       <br/>

       <input
       type="password"
       placeholder="Enter your password"
       value={password}
       onChange={(e)=>setPassword(e.target.value)}
       className="border border-pink-200 focus:outline-none  hover:border-emerald-400 p-0.5  rounded-md text-sm "
       />

       <br/>
       <br/>
       
       <button className=" w-fit  self-center text-base  font-bold bg-red-800 hover:bg-red-300 px-3 py-2 rounded-md cursor-pointer">registe here!</button>
        </form>

        </div>
        </div>
    );   

}
export default Register;