'use client'

import { useForm } from "react-hook-form"
import { AuthCard } from "./AuthCard"
import { signinValidation } from "@/schema"
import {z} from'zod'
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { SubmitButtom } from "./SubmitButton"
import { CustomeInput } from "@/components/input/CustomeInput"
import { useSignInQuery } from "@/hooks/useAuth"
import { ErrorMessageHandle } from "@/components/error/ErrorMessageHandle"

export const SignInForm=()=>{

    const form=useForm<z.infer<typeof signinValidation>>({
        resolver:zodResolver(signinValidation),
        defaultValues:({
            email:'',
            password:''
        })
    })

    const {isPending,mutate,data}=useSignInQuery()

    const onSubmitHandler=(values:z.infer<typeof signinValidation>)=>{
           
        mutate(values)
        

    }

    return(
        <div>
            <AuthCard
            title="SignIn"
            >
            <Form {...form}>

                <form
                 onSubmit={form.handleSubmit(onSubmitHandler)}
                 className="py-5 flex flex-col gap-3"
                >
                     {data &&(
                        <ErrorMessageHandle
                             message={data?.message}
                            status={data?.status}
                         />
                    
                     )}

                    <CustomeInput
                      control={form.control}
                      name="email"
                      disabled={isPending}
                      label={'Email'}
                      placeholder={'ramee@gmail.com'}
                      type={'text'}
                    />
                    <CustomeInput
                      control={form.control}
                      name="password"
                      disabled={isPending}
                      label={'Password'}
                      placeholder={'13*dde'}
                      type={'text'}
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