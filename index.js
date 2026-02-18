const express = require("express")
const app = express()
require("./models/db-connect")

const path = require("path")
const methodOverride = require('method-override')
const Route = require("./Routes/CrudeRoute")


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'))


app.use("/",Route)



app.listen(8080,()=>{
    console.log("App is listening on port")
})
