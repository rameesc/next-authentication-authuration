import React from "react";
import { ToastContainer} from 'react-toastify';

export const ToastProvider=({children}:{children:React.ReactNode})=>{

    return(
        <div>
            <ToastContainer
             position="top-center"
             theme='dark'
             autoClose={4000}
              />
              {children}

        </div>
       
    )

}