import { NextRequest, NextResponse } from "next/server";
;
import { adminRoute, authRoute, protectedRoute, superadminRouet } from "./routes/route";
import { UserDetails } from "./types/type";
import { auth } from "./auth";
import { getSession } from "next-auth/react";


export async function middleware(req:NextRequest){

   const user=await auth();
   
   const USER=user?.user 
   

   const {nextUrl}=req

   const isLoggedIn=!!user?.user
   console.log(nextUrl.pathname)
//     if(!isLoggedIn ){
//       return NextResponse.redirect(new URL('/signin',nextUrl))

//    }

   if(isLoggedIn && authRoute.includes(nextUrl.pathname)){
      return NextResponse.redirect(new URL('/',nextUrl))
   }

   if(!isLoggedIn && protectedRoute.includes(nextUrl.pathname)){
     return NextResponse.redirect(new URL('/signin',nextUrl))
   }


   if(adminRoute.includes(nextUrl.pathname)){
    console.log(USER?.role,10)
      
    if(USER?.role!=='ADMIN'){
         return NextResponse.redirect(new URL('/',nextUrl))
    }
    return null
    
   }
   if(isLoggedIn && superadminRouet.includes(nextUrl.pathname) && USER?.role!=='SUPERADMIN'){
     return NextResponse.redirect(new URL('/',nextUrl))
   }

  
}

export const config = {
    matcher:[ '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)']
}