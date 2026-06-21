const express = require("express");
const app = express();

const port = 3000;



app.get("/",(req,res)=>{
    res.json({
        "name" : "rewas",
        "class": "alpha"
    })
})


app.get("/result/:year/:roll",(req,res)=>{
    console.log(req.params);
    res.send("fail hai")
    
})

app.get("/search",(req,res)=>{
    console.log(req.query);
    res.send("searching data on DB")
})

app.listen(port,()=>{
    console.log("port is runnnig on the port 3000");
    
})