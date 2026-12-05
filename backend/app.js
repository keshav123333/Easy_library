const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require("./routers/auth.router");
const app=express()

app.use(express.json())
app.use(cookieParser())

app.get("/",(req,res)=>{
    res.send("hello this is home page")
})

app.use("/api/auth",authRouter)

module.exports=app