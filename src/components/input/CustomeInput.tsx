import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"

import {Control,FieldValues,Path} from "react-hook-form"
type CustomeInputType <T extends FieldValues>={
    control:Control<T>
    name:Path<T>
    disabled:boolean
    label:string
    placeholder:string
    type?:string|number
}
export const CustomeInput=<T extends FieldValues>({control,disabled,label,name,placeholder,type}:CustomeInputType<T>)=>{

    return(
         <FormField
            control={control}
            name={name}
            disabled={disabled}
            render={({field})=>(
            <FormItem>
                <FormLabel>{label}</FormLabel>
                <FormControl>
                    <Input 
                     {...field} 
                     placeholder={placeholder} 
                     type={`${type}`}/>
                </FormControl>
                <FormMessage/>
            </FormItem>
             )}
                            
        />
    )
}