//use monngoose odm library to connect our express web server to mongodb
let mongoose=require('mongoose')
//connnection string   
let connection=async ()=>{
    try {
     await  mongoose.connect('mongodb://localhost:27017/GUVIECOMBACKEND')
     console.log("Db id connected");
    } catch (error) {
        console.log(error.message)
    }
}
module.exports=connection
