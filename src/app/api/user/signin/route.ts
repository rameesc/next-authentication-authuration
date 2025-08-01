import { AuthUser } from "@/models/authSchema";
import { signinValidation } from "@/schema";
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { createToken } from "@/helper/createToken";
import { connectedToDb } from "@/lib/db";



export const POST=async(req:NextRequest)=>{

    try{
        const body=await req.json()
        const {email,password}=body



       const {success,error}= signinValidation.safeParse(body)

       if(!success){

        return Response.json({
            message:error._zod.def[0].message,
            status:false
        },{status:400})
       }

       //check is exist or not
       await connectedToDb()

        let isAuth=await AuthUser.findOne({email})

        if(!isAuth){

            return Response.json({
                message:"user not found",
                status:false
            },{status:400})

        }
        

        //this login wuth google user no required password!

        if(isAuth.loginSystem=='google'){

            return Response.json({
                message:'login with google',
                status:true
            },{status:200})

        }

        //chekc password is corrcet or not

       const isCorrect = await bcrypt.compare(password,isAuth.password)

       if(!isCorrect){

        return Response.json({
            message:"you enter wrong password",
            status:false
        },{status:401})
       }

       //create token
       const payload={
        email,
        _id:isAuth._id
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

         isAuth.refreshToken=refreshToken;
         isAuth.accessToken=accessToken;
         await isAuth.save()


        return Response.json({
            message:"successfuly Signin",
            status:true,
          
            accessToken,
            refreshToken
        })



    }catch(error:unknown){

        console.log(error)

        Response.json({
            message:"something went wrong",
            status:false
        },{status:500})

    }
}