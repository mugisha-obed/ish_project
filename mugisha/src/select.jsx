import React,{useEffect, useState} from "react";
import axios from "axios";
import "./App.css"
export default function Select(){
const [user,setuser]=useState(null);
useEffect(()=>{
    axios.get("http://localhost:2000/select")
    .then((res)=>{setuser(res.data);})
}, []);

return(
    <>
    <h1>Users</h1>
    {user && (
        <table className="min-w-full border border-gray-300 border-collapse" >
            <thead className="bg-gray-100">
                <tr>
                    <th className="border border-gray-300 px-4 py-2 text-left">ID</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">password</th>
                </tr>
            </thead> 
            <tbody>
                {user.map((u)=>(
                    <tr key={u.id}>
                        <td>{u.id}</td>

                        <td>{u.username}</td>
                        <td>{u.password}</td>

                    </tr>
                ))}
            </tbody>
        </table>
    )}
    </>
)
}