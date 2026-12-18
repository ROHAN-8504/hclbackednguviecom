//seller
let accessroles=(...roles)=>(req,res,next)=>{
try {
  if(!roles.includes(req.user.role))
  {
    return res.status(403).json({msg:"Access Denied"})
  }
  next();
} catch (error) {
    res.status(403).json({msg:error.message})
}
}
module.exports=accessroles