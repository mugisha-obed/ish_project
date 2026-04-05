import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Select from "./select";
import Insert from "./insert";
import DeleteUser from "./delete";
import UpdateUser from "./update";
import Camera from "./camera";
import Review from "./review";
import Inser from "./revins";
export default function App(){
    return(
        <div>
             <h1>my project</h1>
       
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Select/>}/>
                <Route path="/insert" element={<Insert/>}/>  
                <Route path="/delete" element={<DeleteUser/>}/> 
                <Route path="/update" element={<UpdateUser/>}/>
                <Route path="/camera" element={<Camera/>}/>
                <Route path="/review" element={<Review/>}/>
                <Route path="/revins" element={<Inser/>}/>


               
            </Routes>
        </BrowserRouter>
       
           
        </div>
    );
}   

