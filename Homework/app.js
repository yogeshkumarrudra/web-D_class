const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");

app.set("view engines","ejs");

// mongoose.connect();

.then(()=>{
    console.log("mongooseDB is connected");
    
})

.catch(()=>{
    console.log("Got Error");
    
})

const noteSchema = new mongoose.Schema({
    notes:String,
    creation_date:date
})


const note = mongoose.model("note",noteSchema);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", async(req,res)=>{
    let note = await note.find();
    console.log(note);
    


    res.render(note.ejs,{note})

})

app.get("/insertdata",(req,res)=>{

    let data = await note.create(req.body)
    console.log(req.body);
    res.send("aagya")
    
})


app.listen(port,()=>{
    console.log(`server id running on the ${port}` );
    
})