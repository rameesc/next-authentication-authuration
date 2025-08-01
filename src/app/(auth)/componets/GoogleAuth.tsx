'use client'
import Image from 'next/image'
import img from '../../../../public/assets/img/google.png'
import {signIn} from "next-auth/react"
export const GoogleAuth=()=>{


    const loginWithgoogleHandler=()=>{
        signIn('google',{
            redirectTo:'/'
        })

    }

    return(
        <div onClick={loginWithgoogleHandler} className='flex  items-center gap-2 border-1 border-black cursor-pointer rounded-[5px] p-2'>
            <Image alt='img' src={img} width={30} height={30}/>
           <h1 className=" font-[500] text-[18px]  cursor-pointer">Login With Google</h1>
        </div>
    )
}