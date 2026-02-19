const Route = require("express").Router();
const {indexRoute ,formCreate , newCreate , formEdit , updateRoute , deleteRoute } = require("../controllers/UserControllers")

Route.get("/user" , indexRoute)
Route.get("/user/create" , formCreate)
Route.post("/user" , newCreate)
Route.get("/user/:id/edit" , formEdit)
Route.put("/user/:id" , updateRoute)
Route.delete("/user/:id" , deleteRoute)  
 
module.exports = Route;
