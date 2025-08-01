import { PulseLoader } from "react-spinners"


export const Spinner=({size,color}:{size?:number,color?:string})=>{
    return(
          <PulseLoader
            size={size}
            color={color}
          />
    )
}