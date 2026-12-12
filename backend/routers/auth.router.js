const express=require("express")
const {
    registerUser,
    LoginUser,
    logoutUser
}=require("../controllers/auth.controller")
const {verifyToken}=require("../middlewares/auth.middleware")
const {jwtVerify}=require("../controllers/jwt_verify.controller") 
const Router=express.Router()



Router.post("/register" ,registerUser)
Router.post("/login",LoginUser)
Router.post("/logout",logoutUser)
Router.get("/me",verifyToken,jwtVerify)

module.exports=Router


