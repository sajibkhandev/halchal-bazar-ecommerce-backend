
const registrationController=(req,res)=>{
    let { username,email,password}=req.body
    
    console.log(username);
    console.log(email);
    console.log(password);
    
    

}
module.exports=registrationController