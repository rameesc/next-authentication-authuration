import mongoose from "mongoose"



export const connectedToDb=async()=>{

    try{
        console.log(process.env.DB_STRING,".env")
       await mongoose.connect(process.env.DB_STRING!)

       console.log('DB SUCCESSFULY CONNECTED')


    }catch(error:unknown){
        console.log(error)
        console.log("FIALED TO CONNECTED DB")
    }
}