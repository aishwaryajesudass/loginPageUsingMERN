const express = require("express");
const mongoose= require("mongoose");
const cors=require("cors");
require("dotenv").config();


const loginRoutes= require("./routes/loginRoutes");


const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/login",loginRoutes);
mongoose
.connect("mongodb://127.0.0.1:27017/loginDB")
.then(()=>console.log("DB connected"))
.catch((err)=>console.error(err))


module.exports=app;









