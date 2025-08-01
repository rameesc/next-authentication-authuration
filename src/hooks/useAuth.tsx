



//signUp

import { fetchData } from "@/config/axios"
import { axiosErrorHandler } from "@/helper/AxisoErrorHandler"
import { useMutation } from "@tanstack/react-query"
import {UserDataStatus, UserSignIn} from '../types/type'
import { useRouter } from "next/navigation"
import {z} from 'zod'
import { signupValidation } from "@/schema"
import {toast} from 'react-toastify'
import { storeLocalStorage } from "@/helper/store"
import { signIn } from "next-auth/react"
export const useSignupQuery=()=>{

    const route=useRouter()

    return useMutation({
        mutationFn:async(userData:z.infer <typeof signupValidation>)=>{

            try{

              const {data}=await fetchData.post('/user',userData)

             

              if(data?.status){
                 toast.success(data?.message)
                 route.push('/signin')
                return data
              }
               toast.error(data?.message)
              return data


            }catch(error:unknown){

                return axiosErrorHandler(error)

            }

        }
    })
}
export const useSignInQuery=()=>{

    const route=useRouter()

    return useMutation({
        mutationFn:async(userData:{email:string,password:string})=>{

            try{
               
                

              const {data}=await fetchData.post('/user/signin',userData)

              if(data?.status){
                 
           
                storeLocalStorage("accessToken",data?.accessToken)
                storeLocalStorage("refreshToken",data?.refreshToken)
               await signIn("credentials",{
                      email:userData.email,
                      password:userData.password,
                      redirectTo:'/'
                })
                
              }
              return data


            }catch(error:unknown){

                return axiosErrorHandler(error)

            }

        }
    })
}