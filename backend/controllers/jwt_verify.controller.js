 
 


async function jwtVerify(req,res,next){
const {id,username,role}=req.user


res.status(200).json({
    
        id:id,
        username:username,
        role:role
    })


}

module.exports={jwtVerify}