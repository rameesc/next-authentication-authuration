import * as z from 'zod'

export const signupValidation=z.object({
    name:z.string().min(3,{message:"name is required and name character minmam 3"}),
    email:z.string().email({message:"Email is required"}),
    password:z.string().min(6,{message:"password is required and password character must be 6"})

})

export const signinValidation=signupValidation.omit({name:true})