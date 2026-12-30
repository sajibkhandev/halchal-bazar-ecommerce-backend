const emailRegex = require("../helpers/emailRegex");
const Registration = require('../models/registrationSchema')
const bcrypt = require('bcrypt');

const registrationController=async(req,res)=>{
    let { username,email,password}=req.body
    
    
    if(!username){
        res.send({error:"username required"});

    }else if(!email){
        res.send({error:"email required"})
    }
    else if(!emailRegex(email)){
        res.send({error:"valid email required"})

    }
    else if(!password){
        res.send({error:"password required"})
    }
    else {

     let existinguser = await Registration.find({email:email})
    //  console.log(existinguser);
     if(existinguser.length>0){
        res.send({error:"User Existed"})

     }else{

        bcrypt.hash(password, 10, function(err, hash) {

            let registration= new Registration({
            username:username,
            email:email,
            password:hash,

        })

        registration.save()
        res.send({success:"Registration Successful"})
            
            
    
     });
        
     }
     
        
      
        
    }
    
    
    

}
module.exports=registrationController