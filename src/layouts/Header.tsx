'use client'

import { LogOutButtom } from "@/components/LogOut/LogOutButton"
import clsx from "clsx"
import Link from "next/link"
import { usePathname } from "next/navigation"


export const Header=()=>{
  const path=  usePathname()
  const authPathName=['/signin','/signup']

  const navbar=[
    {
        title:'Home',
        link:'/',
        isActive:path=='/',
        id:1
    },
   
    {
        title:'Admin',
        link:'/admin',
        isActive:path=='/admin',
        id:3
    },
    {
        title:'SuperAdmin',
        link:'/superAdmin',
        isActive:path=='/superAdmin',
        id:4
    },
  ]

  if(authPathName.includes(path)){
    return null
  }

    return(
        <div className="bg-blue-500 flex justify-center items-center h-[80px]">
           
            <div className="w-[80%] flex justify-between items-center">
                <div>
                    <Link href={'/'} className="font-bold text-[35px]">Auth</Link>
                </div>
                <div className="flex items-center">
                    <ul  className="flex gap-5 items-center font-bold">
                        {navbar.map((item)=>(
                           <Link 
                            key={item.id}
                            href={item.link}
                             className={clsx('',
                                item.isActive?'border-b-2 border-white':''
                             )} 
                             >
                                {item.title}
                            </Link>
                        ))}
                       
                      
                        <div className="flex gap-2 items-center">
                            <Link href={'/signin'}>Login</Link>
                            <LogOutButtom/>
                        </div>
                        
                    </ul>
                </div>
            </div>
        </div>
    )
}