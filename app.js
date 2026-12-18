//create a simple web server using exptressjs
const express=require('express')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const dotenv=require('dotenv')
dotenv.config()
const connection=require('./config/db')
const product=require('./models/productmodel')
const user=require('./models/usermodel')
const auth=require('./middlewares/authentication')
const accessroles=require('./middlewares/accessroles')
let cors=require('cors')
let app=express();
const port=process.env.PORT || 5000

app.use(cors())
//middleware-its a fcuntion that runs between req and resonse 
let logging=(req,res,next)=>{
   console.log(req.method,Date.now(),"middlware passed")
   next();
}
app.use(logging)

app.use(express.json())




//app.METHOD(PATH, HANDLER);
app.get('/health',(req,res)=>{
  res.send("server is active")
})

app.get('/products',auth,accessroles('seller','buyer'),async (req,res)=>{
try {
 let allproducts= await product.find()
 res.json(allproducts)
  } catch (error) {
  res.json({msg:error.message})
}})

app.post('/products',auth,accessroles('seller'),async (req,res)=>{
  try {
    const {title,price,image}=req.body
     await product.create({title,price,image})
     res.json({msg:"product saved"})
  } catch (error) {
    res.json({msg:error.message})
  }
})

app.patch('/products/:id',auth,accessroles('seller'),async (req,res)=>{
  try {
       let pid=req.params.id
       const {title}=req.body
     await  product.findByIdAndUpdate(pid,{title})
   res.json({msg:"product updated"})
  } catch (error) {
    res.json({msg:error.message})
  }
})

app.delete('/products',auth,accessroles('seller'),async (req,res)=>{
  try {
      let id=req.query.pid
     await product.findByIdAndDelete(id)
     res.json({msg:"product deleted"})
  } catch (error) {
    res.json({msg:error.message})
  }
})


//=====================================users=================================================================

app.post('/api/register',async (req,res)=>{
  const {username,password,email,phno,role}=req.body
//check1-whether the user is actaully send all the details??
if(!username || !password || !email || !phno || !role){
  return res.json({msg:"missing fileds"})
}
//check whther user already exist or not
let userexist=await user.findOne({email})
if(userexist) return res.json({msg:"user already exist"})
//hash the password
let hashedpassword=await bcrypt.hash(password,10)
 await user.create({username,password:hashedpassword,email,phno,role})

 res.json({msg:"registration Succesfull"})

})
///=======LOGIN===============
app.post('/api/login',async (req,res)=>{
  try {
    const {email,password}=req.body
  if(!email || !password){
    return res.json({msg:"missing fields"})
  }
  
  let userfound=await user.findOne({email})
 if(!userfound) return res.json({msg:'email or password incorrect'})

  //password check  //password1234
 let ispassword=await bcrypt.compare(password,userfound.password)
  if(!ispassword) return res.json({msg:'email or password is incorrect'})

//create a token an dsen dthe toen to the client
//payload  //expires date  //secret
let payload={email:email,
  role:userfound.role,
  aud:"ecom backend",
  name:userfound.username}
  
  let secretkey=process.env.SECRETKEY
let token= await jwt.sign(payload,secretkey,{expiresIn:'10d'})

    res.json({msg:"login succesfull",
      token
    })

  } catch (error) {
    res.json({msg:error.message})
  }
})

app.listen(port,async ()=>{
    console.log(`the server is running in ${port}`)
    connection();
})