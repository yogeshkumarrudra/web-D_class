const express = require("express");
const app = express();


app.use((req,res,next)=>{
    let out = `url = ${req.url} and address is ${req.ip}`
    console.log(out);
    next();
    
})


app.use((req,res,next)=>{
    console.log("middlewear 1 is running");
    let auth = false;
    if(auth){
        res.send("auth failed ... try again")
    }
    else{
        next();
    }
    
})


app.use((req,res,next)=>{
    console.log("middlewear 2 respond to email auth");
    let auth = true;
    if(auth){
        res.send("auth failed ... try again")
    }
    else{
        next();
    }
    
})


app.use((req,res,next)=>{
    res.send("404 not found")
})


app.get("/",(req,res)=>{
    res.send("Home page...")
})


app.listen(3000,()=>{
    console.log(`surver is running at 3000`);
    
})