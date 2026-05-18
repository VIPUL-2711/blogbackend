
const express=require('express');
const app=express();

//load config from env file 
require("dotenv").config();
const PORT =process.env.PORT || 3000;

//middleware to parse json request body

app.use(express.json());

//import routes from todo api
const blogroutes=require("./routes/blog");
// const todo = require('./model/Todo');
//mount the todo api routes
app.use("/api/v1",blogroutes);

//start server
app.listen(PORT,()=>{
  console.log(`server started at port no ${PORT}`);
})

//connect to the database

const dbconnect =require("./config/Database");
dbconnect();

//default route

app.get("/",(req,res)=>{
  res.send(`<h1> this is HOMEPAGE </h1>`)
})
