const express = require("express");
const mongoose = require("mongoose")
const app = express();

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose.connect("mongodb://localhost:27017/Hi-Tech")

.then(()=>{
    console.log("mongooseDB is connected");
    
})
.catch(()=>{
    console.log("Catch aa gaya hai "); 
});

//note
const studentSchema = new mongoose.Schema({
    Name:String,
    Roll:Number,
    Course:String,
});

//model
const students = mongoose.model("students",studentSchema);

// why do we create model?
//because if we have to perform any operations related to note on database
//operations means CRUD(Create->POST, Read->GET, Update->PATCH and Delete->DELETE) operations 




app.get("/",(req,res)=>{
    res.render("home.ejs")
})

app.get("/insertdata",(req,res)=>{
    res.render("form.ejs")
})


app.post("/createdata",async(req,res)=>{    
    let data =await students.create(req.body)
    console.log(req.body);
    res.redirect("/getdata")  
})


app.get("/getdata",async(req,res)=>{
    let allstudent = await students.find();
    console.log(allstudent);
    res.render("students.ejs",{allstudent})
});


app.get("/Delete/:userid",async(req,res)=>{
    console.log(req.params.userid);
    let deldata = await students.findByIdAndDelete(req.params.userid);
    res.redirect("/getdata");
})


app.post("/update/:userid",async(req,res)=>{
    let data=await students.findByIdAndUpdate(req.params.userid,req.body,{new:true});
    res.redirect("/getdata");
})


app.get("/test", async(req,res)=>{
    let data = await students.updateMany({Name:"pg wala"},{Name:"parth_sarth"})
    console.log(data);
    res.send("bye... testing route...")
})








app.listen(3000,()=>{
    console.log("localhost is sarted");
})