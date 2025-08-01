'use client'
import React from "react"
import { GoogleAuth } from "./GoogleAuth"
import Link from "next/link"



type AuthCardType={
    children:React.ReactNode,
    title:string
}
export const AuthCard=({children,title}:AuthCardType)=>{

    return(
        <div className="border-1 border-black p-5 rounded-[5px] w-[400px] bg-white">
            <div>
                <h1 className="font-bold text-[30px]">{title}</h1>
            </div>
            <div>
              {children}
            </div>
              
            <div className="border-t-1 py-2">
               <GoogleAuth/>
            </div>
             <div>
                {title=='SignIn'?(
                    <p className="text-sm text-blue-600 cursor-pointer">You don,t have account <Link href={'/signup'}>SignUp</Link></p>
                ):(
                    <p className="text-sm text-blue-600 cursor-pointer">If you already have account <Link href={'/signin'}>SignIn</Link></p>
                )}

             </div>
        </div>
    )
}