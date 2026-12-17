let mongoose=require('mongoose')
let userschema=new mongoose.Schema({
    username:{type:String,required:true,unique:true},
    password:{type:String,required:true,minlengh:8},
    email:{type:String,required:true,unique:true},
    phno:{type:String,required:true,minlength:10},
    role:{type:String,enum:["seller","buyer"],required:true}
},{timestamps:true})
module.exports=mongoose.model('users',userschema)