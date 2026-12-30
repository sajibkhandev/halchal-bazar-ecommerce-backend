const Registration = require('../models/registrationSchema')
const bcrypt = require('bcrypt');
const loginController =async(req,res)=>{

    let {email,password}=req.body

    // console.log(email);
    // console.log(password);

  let singleuser = await Registration.findOne({email:email})
    if(singleuser){
        bcrypt.compare(password, singleuser.password, function(err, result) {
        //    console.log(result);
           if(result){
            res.send({success:"Login Successful"})
           }else{
             res.send({error:"Invalid Credential"})

           }
    
      });
       
        

    }else{
        res.send({error:"Invalid Credential"})

    }
    
  

    


  
   

}
module.exports=loginController