const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("home page...")
})

app.post("/regester",(req,res)=>{
    console.log(req.body);

    res.send("user regidtration completed..")
    
})

app.listen(port,()=>{
    console.log(`server is running on the port${port}`);
    
})