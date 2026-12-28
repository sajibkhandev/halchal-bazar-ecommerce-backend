const secureApi=(req,res,next)=>{
    if(req.headers.authorization=="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6InNhamlia2hhbiIsImFkbWluIjp0cnVlLCJpYXQiOjE1MTYyMzkwMjJ9.DhcXj97ywMfGVb54oc2K07MV40UIYBRP8HP7VAfQUYw"){
        next()
    }else{
        res.send({error:"Authorization Failed"})
    }
   

}
module.exports=secureApi