const mysql=require("mysql2")
const db=mysql.createConnection({
    host:"localhost",
    port:3307,
    user:"root",
    password:"root123",
    database:'intern_tracker'
})
db.connect((err)=>{
    if(err){
        console.log("database connection failed")
    }
    else{
        console.log("mysql connected successfully")
    }
})
module.exports=db;