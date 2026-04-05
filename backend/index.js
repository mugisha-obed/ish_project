const express=require("express")
const bcrypt=require("bcryptjs")
const cors=require("cors")

const mysql=require("mysql2")
const app=express()
app.use(express.json())
app.use(cors()) 
app.listen(2000,()=>{
console.log("http://localhost:2000")
})

const conn=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"my_project"

})

conn.connect((err)=>{
    if(err){
        console.log("Error connecting to database",err)
    }else{
        console.log("Connected to xampp server")
    }   
})
// const database="create database my_project"
// conn.query(database,(err,result)=>{
//     if(err){
//         console.log("Error db created",err)
//     }else{  
//         console.log("Database created",result)

//     }})
 
// const table="create table users(id int(120) primary key auto_increment,username varchar(120) not null ,password varchar(120))"

// conn.query(table,(err,result)=>{
//     if(err){
//         console.log("Error db created",err)
//     }else{
//         console.log("table created",result)
//     }   


// }
// )

//api for retrieve data in users table

app.get("/select",(req,res)=>{
    const select="select * from users"
    conn.query(select,(err,result)=>{
    if(err){
        console.log(err)
    }else{
        console.log(result)
        res.json(result)
    }  

})
})

//api for add data in users table

app.post("/insert",async(req,res)=>{
const {id,username,password}=req.body
const hashedpassword=await bcrypt.hash(password,10)
const insert="insert into users() values(?,?,?)"
conn.query(insert,[id,username,hashedpassword],(err,result)=>{
    if(err){
        console.log(err)
        res.status(500).json({error: err.message})
    }else{
        console.log(result)
        res.json({message: "User inserted successfully", result})
    }                   

})
})

//api for update data in users table


app.put("/update/:id", (req, res) => {
  const id = req.params.id;
  const { username, password } = req.body;

  bcrypt.hash(password, 10, (err, hashedpassword) => {
    if (err) return res.json(err);

    const sql = "UPDATE users SET username=?, password=? WHERE id=?";
    conn.query(sql, [username, hashedpassword, id], (err, result) => {
      if (err) return res.json(err);
      return res.json("Updated successfully");
    });
  });
});


//api for delete data in users table
app.delete("/delete/:id", (req, res) => {
  const id = req.params.id

  const delet= "DELETE FROM users WHERE id = ?";
  conn.query(delet, [id], (err, result) => {
    if (err) {
      console.log(err);
      res.json(err);
    }
     res.json("User deleted successfully",result);
  });
});    
