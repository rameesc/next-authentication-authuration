
import JWT from "jsonwebtoken"

type CreateTokenType={
    payload:{
        email:string,
        _id:string
    },
    secret:string,
    expire:'1d'|'5d'
}
export const createToken=({payload,secret,expire}:CreateTokenType)=>{

   return JWT.sign(
        payload,
        secret,
        {expiresIn:expire}
    )
}