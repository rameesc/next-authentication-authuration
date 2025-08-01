'use client'
import { signOut } from "next-auth/react"
import { Button } from "../ui/button"


export const LogOutButtom=()=>{

    return(
        <div>
            <Button onClick={()=>signOut()}>LogOut</Button>
        </div>
    )
}