const mongoose = require("mongoose");

//create a schema
let productschema=new mongoose.Schema({
    title:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
})

let product=mongoose.model('products',productschema)

module.exports=product