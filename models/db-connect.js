const mongoose = require("mongoose")

mongoose.connect("mongodb://localhost:27017/newcrude").then(()=>{
    console.log("db connect")
}).catch((err)=>{
    console.log(err)
})