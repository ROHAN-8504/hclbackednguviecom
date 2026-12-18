let jwt=require('jsonwebtoken')
let auth=(req,res,next)=>{
let token=req.headers.authorization.split(' ')[1]
try {
    if(!token) return res.status(401).json({msg:"token required"})
 let decoded=jwt.verify(token,process.env.SECRETKEY)
 req.user=decoded
 next();
} catch (error) {
    res.status(401).json({msg:error.message})
}
}
module.exports=auth