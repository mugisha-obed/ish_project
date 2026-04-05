import React from "react";
import { Link } from "react-router-dom";
 
export default function Menu() {
return(
    <>
    <h1>Menu</h1>
    <Link to="/select">Select</Link><br/>
    <Link to="/insert">Insert</Link><br/>
    <Link to="/update">Update</Link><br/>
    <Link to="/delete">Delete</Link><br/>       
   
    </>
)
}   