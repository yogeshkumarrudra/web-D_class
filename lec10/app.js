const express = require("express");
const mongoose = require("mongoose")
const app = express();

app.set("view engine","ejs");


mongoose.connect("mongodb+srv://yogeshkumarrudra21_db:8a7QXqPVwajX64v9@cluster0.0ccsk41.mongodb.net/?appName=Cluster0")

.then(()=>{
    console.log("mongooseDB is connected");
    
})
.catch(()=>{
    console.log("Catch aa gaya hai "); 
});

const studentSchema = new mongoose.Schema({
    Name:String,
    Roll:Number,
    Course:String,
});

//model
const students = mongoose.model("students",studentSchema);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/",async(req,res)=>{
    let allstudent = await students.find();
    console.log(allstudent);

    // allstudent = allstudent.filter((x)=>{
    //     return x.Roll>65
    // })
    
    // res.send(allstudent)

    res.render("students.ejs",{allstudent})
});

app.get("/insertdata",(req,res)=>{
    res.render("form.ejs")
})




app.post("/createdata",async(req,res)=>{
    // let obj ={
    //     Name:"Rishav",
    //     Roll:21,
    //     Course:"AI/ML"
    // };
    // console.log(req.body);
    
    let data =await students.create(req.body)
    console.log(req.body);
    res.send("Hi")
    
})




app.listen(3000,()=>{
    console.log("localhost is sarted");
})