const mongoose =reqiire('mongoose');


const userSchema=new mongoose.Schema(
    {
        username:{
            type:String,
            required:true,
            unique:true
        },
        email:{
            type:String,
            required:true,
        }
        ,
        password:{
            type:String,
            requried:true
        },
        role:{
            type:String,
            enum:['user','publisher'],
            default:'user'
        }
    }
)

const userModel=mongoose.model('User',userSchema)

module.exports=userModel;