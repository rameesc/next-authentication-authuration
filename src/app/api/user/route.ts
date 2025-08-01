import { AuthUser } from "@/models/authSchema";
import { signupValidation } from "@/schema";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { connectedToDb } from "@/lib/db";



//create register user api
export const POST=async(req:NextRequest)=>{

    try{

        const body=await req.json()
        const {name,email,role,password}=body

        if(!body){
            return Response.json({
                message:"please fill input",
                status:false
            },{status:400})
        }

       const {success,error}= signupValidation.safeParse(body)

       if(!success){
         
        return Response.json({
            message:error._zod.def[0].message,
            status:false
        },{status:400})
       }

       await connectedToDb()
       console.log(name,email)

       //user already esist or not
       const isAuth=await AuthUser.findOne({email:body.email})

       if(isAuth){
        return Response.json({
            message:"User already exist ",
            status:false
        },{status:400})
       }

       //verify email

       //create hash passowrd
        const hashPassword  = await bcrypt.hash(password,10)

       //create token

       //create user

      await AuthUser.create({
        password:hashPassword,
        name,
        email,
        role
      })

      return Response.json({
        message:"successfuy Signup",
        status:true
      },{status:200})



    }catch(error:unknown){

        console.log(error)

        Response.json({
            message:"something went wrong",
            status:false
        },{status:500})

    }
    
}



export const GET=async(req:NextRequest)=>{

    try{
       return Response.json({
            message:"ok"
        })

    }catch(error:unknown){

        Response.json({
            message:"something went wrong",
            status:false
        },{status:500})

    }
}