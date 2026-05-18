//import mongoose
const mongoose=require('mongoose');

//import env variables for database_url;
require("dotenv").config();
//dbconnect;
const dbconnect=()=>{
  mongoose.connect(process.env.DATABASE_URL)
  .then(()=>console.log("db connection succesfully")
  )
  .catch((error)=>{
    console.log("issue in db connection");
    console.error(error.message);
    process.exit(1);
  });
}

module.exports=dbconnect;