const express = require("express");
const app = express();
const fs =require("fs");
let i = 0;
const port = 3000;


app.use((req,res,next)=>{
    const timestamp = new Date();
    console.log(timestamp);
    const log = `clint data =${i},${req.url}, ${timestamp} \n`
    fs.appendFileSync("log.txt",log, "utf-8")
    next();
})


app.get("/",(req,res)=>{
    res.send("home page is running... after installing nodemon")
})

app.post("/register",(req,res)=>{
    res.send("user are at register page..")
})

app.listen(port,()=>{
    console.log(`server is running on the port${port}`);
    
})

