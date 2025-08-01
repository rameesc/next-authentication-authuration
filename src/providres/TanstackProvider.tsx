'use client'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import React from "react"


type TanstackProviderType={
    children:React.ReactNode
}
export const TanstackProvider=({children}:TanstackProviderType)=>{

    const queryClient=new QueryClient()

    return(
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>

    )
}