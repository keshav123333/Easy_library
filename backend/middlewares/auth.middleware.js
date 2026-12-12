const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken")


async function authPublisher(req,res,next){
    const token=req.cookies.token;

    if(token){
       return  res.status(401).json({
        message:"You are not authorized to access this route"
       })
    }
     
    try{

        const user=jwt.verify(tokem,process.env.JWT_SECRET);

        if(user.role.trim().toLowerCase()!=="publisher"){
            res.status(401).json({
                message:"You are not authorized to access this route"
            })
        }
        req.user=user;
        next();

    }
    catch(err){
        res.status(401).json({
            message:"You are not authorized to access this route"
        })
    }

}


async function authUser(req,res,next){

    const token =req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"you are not authorized to access this route"
        })
    }

    try{
        const user= jwt.verify(token,process.env.JWT_SECRET)
        if(user.role.trim().toLowerCase()!=="user"){
            res.status(401).json({
                message:"You are not authorized to access this route"
            })
        }
        req.user=user;
        next();
    }
    catch(err){
        res.status(401).json({
            message:`You are not authorized to access this route ${err.message}`
        })
    }
}

function verifyToken(req, res, next) {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Not authenticated"
        });
    }

    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
         

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}

module.exports={
    authPublisher,
    authUser,
    verifyToken
}