import axios from "axios"



export const axiosErrorHandler=(error:unknown)=>{

    if(axios.isAxiosError(error)){
        return error.response?.data 
    }else{
        return 'something went wrong'
    }
}