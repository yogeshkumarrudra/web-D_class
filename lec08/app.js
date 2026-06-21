const express = require("express");
const app = express();


app.set("view engine", "ejs")


let yogesh = {
    name: "yogesh",
    roll:30
}

let rewas = "Randi";
let parth = "Kala Jadu";
let ali = "BokaChoda";



app.get("/",(req,res)=>{
    // res.send("home page...")
    res.render("user",{yogesh,rewas,parth,ali})
    
})

app.get("/name",(req,res)=>{
    
    console.log(req.url);
     res.send("bjdvcdvjadbvcj")
    // res.render("user",{yogesh,rewas,parth})
    
})


app.listen(3000,()=>{
    console.log("server is running at 3000");
    
})