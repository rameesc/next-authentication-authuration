'use client'

import { useForm } from "react-hook-form"
import { AuthCard } from "./AuthCard"
import {z} from "zod"
import { signupValidation } from "@/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@/components/ui/form"
import { CustomeInput } from "@/components/input/CustomeInput"
import { SubmitButtom } from "./SubmitButton"
import { ErrorMessageHandle } from "@/components/error/ErrorMessageHandle"
import { useSignupQuery } from "@/hooks/useAuth"

export const SignUpForm=()=>{

    const form=useForm<z.infer <typeof signupValidation>>({
        resolver:zodResolver(signupValidation),
        defaultValues:({
            email:'',
            name:'',
            password:''
        })
    })


    const {isPending,mutate,data}=useSignupQuery()


    const onSubmitHanedler=(value:z.infer <typeof signupValidation>)=>{

        mutate(value)
        
    }

    return(
        <div>
           <AuthCard 
            title="SignUp"
           >

            <Form {...form}>
                <form 
                 onSubmit={form.handleSubmit(onSubmitHanedler)}
                 className="py-5 flex flex-col gap-2"
                 >
                    {data &&(
                        <ErrorMessageHandle
                           message={data?.message}
                           status={data?.status}
                         />

                    )}
                    
                    <CustomeInput
                      control={form.control}
                      disabled={isPending}
                      label="Name"
                      name="name"
                      placeholder="ramees"
                       type={'type'}
                    />
                    <CustomeInput
                      control={form.control}
                      disabled={isPending}
                      label="Email"
                      name="email"
                      placeholder="ramees@gmail.com"
                       type={'type'}
                    />
                    <CustomeInput
                      control={form.control}
                      disabled={isPending}
                      label="Password"
                      name="password"
                      placeholder="*******"
                       type={'type'}
                    />
                    <SubmitButtom
                      isPendding={isPending}
                    />
                </form>
            </Form>

           </AuthCard>
        </div>
    )
}