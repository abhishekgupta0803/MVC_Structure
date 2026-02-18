const mongoose = require("mongoose")
const schema = mongoose.Schema({
    name:{
        type:String,
    },
    message:{
    type:String,
    }
})

const user = mongoose.model("user",schema)

module.exports = user