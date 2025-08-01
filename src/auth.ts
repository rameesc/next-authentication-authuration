import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from 'next-auth/providers/credentials'

import { getUserByEmail, loginWithGoogle } from "./helper/authLogic"
import { UserDetails } from "./types/type"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
        clientId:process.env.AUTH_GOOGLE_ID,
        clientSecret:process.env.AUTH_GOOGLE_SECRET
    }),
    Credentials({

       async authorize(credentials){
          
           const {email}=credentials

           const {status,user:isUser}=await getUserByEmail(email as string)

          

           if(!status||!isUser){
              return null

            }

             const user = {
                 email: isUser.email,
                 role: isUser.role,
                 name: isUser.name,
                 accessToken: isUser.accessToken,
                 refreshToken: isUser.refreshToken,
                 id: isUser._id.toString() , // ✅ map _id to id
             };
          
             return user

          
       }
    })
  ],
   pages:{
    signIn:'/signin',
    error:'/signin'

   },
   callbacks:{

      async jwt({token,user}){
            
            if (user) {
                const isUser = await getUserByEmail(user.email as string);
                const dbUser = isUser.user;

                token.id = dbUser._id;
                token.email = dbUser.email;
                token.role = dbUser.role;
                token.name = dbUser.name;
                token.accessToken = dbUser.accessToken;
                token.refreshToken = dbUser.refreshToken;
           }
     
         
            return token
      },
     
      async session({token,session}){
       

               if (session.user) {
                 session.user.id = token.id as string;
                 session.user.email = token.email as string;
                 session.user.role = token.role as string;
                 session.user.name = token.name as string;
                 session.user.accessToken = token.accessToken as string;
                 session.user.refreshToken = token.refreshToken as string;
               }
          return session;
       
       
        

        
      },

      
      async signIn({user,account,profile}){
        console.log(account,1000)
        console.log(user,2000)
          
        if(account?.provider=='google'){
            const {email,name}=user

            const {status}=await getUserByEmail(email as string)

            if(status){
                return true
            }

            //loging with google and user data store to db

           const users= await loginWithGoogle(email!,name!)
           if(users?.status){

             return true
           }

           return false
        }

        if(account?.provider=='credentials'){

            const {email}=user

             const {status}=await getUserByEmail(email as string)

            if(status){
                return true
            }
            return false

        }
       
       return false
      }
   }
})