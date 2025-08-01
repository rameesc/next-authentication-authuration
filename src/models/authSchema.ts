import mongoose from "mongoose";


const authSchema=new mongoose.Schema({

    name:{
        type:String
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:false

    },
    refreshToken:{
        type:String,
        default:null
    },
    accessToken:{
        type:String,
        default:null

    },
    loginSystem:{
        type:String,
        enum:['mannul','google'],
        default:"mannul"
    },
    role:{
        type:String,
        enum:["USER",'ADMIN','SUPERADMIN'],
        default:"USER"
    }
},{
    timestamps:true
})

export const AuthUser=mongoose.models?.AuthUser || mongoose.model("AuthUser",authSchema)