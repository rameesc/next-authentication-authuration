import { createToken } from "@/helper/createToken";
import { connectedToDb } from "@/lib/db";
import { AuthUser } from "@/models/authSchema";
import { NextRequest } from "next/server";


export const POST=async(req:NextRequest)=>{

    try{
         const {email,name}=await req.json()
          await connectedToDb()
         console.log(email)
         const isAuth=await AuthUser.findOne({email})

         if(isAuth){
            return Response.json({
                message:"user already exist",
                status:true
            },{status:200})
         }
          

         //create user
         let isUser=await AuthUser.create({
            email,
            name,
            loginSystem:'google'


         })


         const payload={
            _id:isUser._id,
            email:isUser.email
         }

                 const token_secrect:string=process.env.AUTH_TOKEN_SECRECT!
                 const accessExpir=process.env.AUTH_ACCESSTOEKN_EXPIRED! as '1d'|'5d'
                 const refresExpir=process.env.AUTH_REFRESHTOKE_EXPIRED! as '1d'|'5d'
         
                const accessToken = createToken({
                 payload,
                 secret:token_secrect,
                 expire:accessExpir
                  })
         
                 const refreshToken = createToken({
                 payload,
                 secret:token_secrect,
                 expire:refresExpir
                  })


        isUser.refreshToken=refreshToken;
        isUser.accessToken=accessToken;
        await isUser.save()

         

        return Response.json({
            message:"user successfuly login with google",
            status:true
        })
          

    }catch(error:unknown){

        console.log(error)

        Response.json({
            message:"something went wrong",
            status:false
        },{status:500})

    }

   
}