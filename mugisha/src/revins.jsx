import React, { useState } from "react";
import axios from "axios";  
export default function Inser(){
const [username,setusername]=useState("")
const [password,setpassword]=useState("")

const handle=async(e)=>{
    e.preventDefault()
    try{
        const res=await axios.post('http://localhost:2000/insert',{
            username,
            password
        })
    }catch(err){
console.log(err)
    }
}
return (
    <>
    
    <form onSubmit={handle}>

       username <input type="text" name="username" value={username} onChange={(e)=>setusername(e.target.value)} /><br />
       password <input type="text" name="password" value={password} onChange={(e)=>setpassword(e.target.value)} />
       <input type="submit" value="signup" />
    </form>
    
    </>
)

}