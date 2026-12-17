const db=require('./db')
const express=require("express")

const app=express()
const cors=require("cors")
app.use(cors())
app.use(express.json())
app.get('/',(req,resp)=>{
    resp.send("welcome to intern teracker API")
})
app.listen(3000,()=>{
    console.log("server started")
})