const express = require("express");
const app = express();

app.use((req,res,next)=>{
    console.log(`${req.url} running middle 1`);

    next();
    
})


app.get("/",(req,res)=>{
    res.send({
        "name": "Yogesh kumar",
        "whichclass":"alpha"
    })
})


app.listen(3000,()=>{
    console.log("server is running at 3000");
    
})