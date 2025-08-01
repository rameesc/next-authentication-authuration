'use client'

import clsx from "clsx"
import { useState } from "react"


type ErrorMessageType={
    message:string,
    status:boolean
}
export const ErrorMessageHandle=({message,status}:ErrorMessageType)=>{

    const [hidden,sethidden]=useState(true)
    return(
        <div className={clsx("border-1 border-black p-2 rounded-[5px]  relative",
            status?'bg-green-300':'bg-red-300',
            hidden?'block':'hidden'
        )}>
           <p className={clsx(
            status?'text-green-800':'text-red-800'
           )}>{message}</p>
           
           <div className=" absolute top-0 right-[10px]">
            <p onClick={()=>sethidden(false)} className="font-bold text-[18px] text-red-800 cursor-pointer">x</p>
           </div>
        </div>
    )
}