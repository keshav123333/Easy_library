const express=require("express")
const {
    registerUser,
    LoginUser,
    logoutUser
}=require("../controllers/auth.controller")

const Router=express.Router()


Router.post("/register",registerUser)
Router.post("/login",LoginUser)
Router.post("/logout",logoutUser)

module.exports=Router


