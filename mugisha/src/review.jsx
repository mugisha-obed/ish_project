import React, { use, useEffect, useState } from "react";
import axios from "axios";
export default function  select(){
    const [user,setuser]=useState(null)
    useEffect(()=>{
        axios.get('http://localhost:2000/select')
        .then((res)=>{setuser(res.data)})
    },[])

    return(
        <>
        <div>
         
{user&&(
    <table className="h-full w-full border border-gray-300 border-collapse">
        <tr>
            <th>id</th>
            <th>name</th>
            <th>password</th>
        </tr>
           <tbody>
        {user.map((u)=>(     <tr key={u.id}>
            <td>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.password}</td>
                

            </tr>
            )
       
        )}</tbody>
    </table>
)}

        </div>
        </>
    )
}

