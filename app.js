//create a simple web server using exptressjs
const express=require('express')
const connection=require('./config/db')
const product=require('./models/productmodel')
let cors=require('cors')
let app=express();
const port=3000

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

app.get('/products',async (req,res)=>{
try {
 let allproducts= await product.find()
 res.json(allproducts)
  } catch (error) {
  res.json({msg:error.message})
}})

app.post('/products',async (req,res)=>{
  try {
    const {title,price,image}=req.body
     await product.create({title,price,image})
     res.json({msg:"product saved"})
  } catch (error) {
    res.json({msg:error.message})
  }
})

app.patch('/products/:id',async (req,res)=>{
  try {
       let pid=req.params.id
       const {title}=req.body
     await  product.findByIdAndUpdate(pid,{title})
   res.json({msg:"product updated"})
  } catch (error) {
    res.json({msg:error.message})
  }
})




























app.listen(port,async ()=>{
    console.log(`the server is running in ${port}`)
    connection();
})