const db = require("../models/user")

const indexRoute  =  async (req,res)=>{
    let data = await db.find();
    res.render("show.ejs" , {data})
}


const  formCreate = (req,res)=>{
    res.render("update.ejs")
}

const newCreate = async (req,res)=>{
    const {name , message} = req.body
    let newUser =  new db({name , message});
    await newUser.save()
    res.redirect("/user")


}


const formEdit = async (req,res)=>{
    const id = req.params.id;
    const data = await db.findById(id)
    res.render("edit.ejs",{data , id})
}


const updateRoute = async (req,res)=>{
     const id = req.params.id;
     const data = req.body;
    const editData = await db.findByIdAndUpdate(id , data)
    await  editData.save()
    res.redirect("/user")
}


const deleteRoute =  async (req,res)=>{
     let {id} = req.params;
     await db.findByIdAndDelete(id)
     res.redirect("/user")
}

module.exports = {
    indexRoute ,
    formCreate,
    newCreate ,
    formEdit ,
    updateRoute ,
    deleteRoute ,


}
