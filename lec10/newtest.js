// ======================================
// 1. IMPORT PACKAGES
// ======================================

const express = require("express");
const mongoose = require("mongoose");


// ======================================
// 2. CREATE EXPRESS APP
// ======================================

const app = express();


// ======================================
// 3. APP CONFIGURATION & MIDDLEWARE
// ======================================

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// ======================================
// 4. DATABASE CONNECTION
// ======================================

mongoose.connect("mongodb+srv://YOUR_URL")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});


// ======================================
// 5. SCHEMA
// ======================================

const studentSchema = new mongoose.Schema({

    Name: String,
    Roll: Number,
    Course: String

});


// ======================================
// 6. MODEL
// ======================================

const Student = mongoose.model("students", studentSchema);


// ======================================
// 7. ROUTES
// ======================================


// ------------------------
// READ DATA
// ------------------------

app.get("/", async (req, res) => {

    let allstudent = await Student.find();

    res.render("students", { allstudent });

});



// ------------------------
// SHOW INSERT FORM
// ------------------------

app.get("/insertdata", (req, res) => {

    res.render("form");

});



// ------------------------
// CREATE DATA
// ------------------------

app.post("/createdata", async (req, res) => {

    await Student.create(req.body);

    res.redirect("/");

});



// ======================================
// 8. START SERVER
// ======================================

app.listen(3000, () => {

    console.log("Server Started");

});