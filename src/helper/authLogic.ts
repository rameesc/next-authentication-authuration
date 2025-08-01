import { fetchData } from "@/config/axios"
import { AuthUser } from "@/models/authSchema"



export const getUserByEmail=async(email:string)=>{

    try{

       const  isUser = await AuthUser.findOne({email:email}).select("-password")

       if(isUser){
          return {
            user:isUser,
            status:true
          }

       }
       return {
        message:'user not found',
        status:false
       }


    }catch(error:unknown){
        return {
            message:"something went wrong",
            status:false
        }
    }
}

export const loginWithGoogle=async(email:string,name:string)=>{
    try{

       const {data}=await fetchData.post('/user/google',{email,name})

       return data


    }catch(error:unknown){
        return {
            message:"something went wrong",
            status:false
        }

    }
}