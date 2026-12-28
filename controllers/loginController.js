const Registration = require('../models/registrationSchema')
const loginController =async(req,res)=>{
    let {email,password}=req.body
   console.log(email)
   console.log(password)
   let alldata = await Registration.findOne({email:email})
   if(alldata){
    if(alldata.password==password){
        res.send({success:"login successfull"})
    }else{
        res.send({errro:"Invalid Credintial"})

    }

   }else{
    res.send({errro:"Invalid Credintial"})
   }
 

  
   

}
module.exports=loginController