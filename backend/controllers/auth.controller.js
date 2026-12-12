const userModel = require('../models/user.model');
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs')


async function registerUser(req,res){
    const {username,email,password,role="user"}=req.body;

    const isalreadyExist=await userModel.findOne(
        {
            $or:[
                {username:username},
                {email:email}
            ]
        }
    )

    if(isalreadyExist){
        res.status(400).json({
            success:false,
            message:"User already exist"
        })
    }

    const hashpassword=await bcrypt.hash(password,12)
    const user= await userModel.create({
        username:username,
        email:email,
        password:hashpassword,
        role:role
    })
    const token=jwt.sign({
        id:user._id,
        username: username,
         
        role:user.role
    },process.env.JWT_SECRET,{
        expiresIn:"1d"
    })

    res.cookie("token",token)

    res.status.json({
        message:"User registered successfully",
    })


}


async function LoginUser(req,res){
    const {username,password}=req.body;

    const user=await userModel.findOne({
        $or:[
            {username:username},
            {email:username}
        ]
    })
    if(!user){
        res.status(404).json({
            success:false,
            message:"User not found"
        })
    }

    const isPass=await bcrypt.compare(password,user.password)

    if(!isPass){
        res.status(400).json({
            message:"Invalid password"
        })
    }
    const token=jwt.sign({
        id:user._id,
        username: user.username,
        role:user.role
    },process.env.JWT_SECRET,{
        expiresIn:"1d"
    })


    res.cookie("token",token)

    res.status(200).json({
        success:true,
        message:"User logged in successfully",
        username:user.username,
        role:user.role
    })

}


async function logoutUser(req,res){

    res.clearCookie("token")
    res.status(200).json({ 
        message:"User logged out successfully"
     })
}

module.exports={
    registerUser,
    LoginUser,
    logoutUser
}