

export type  UserDataStatus={
    message:string,
    status:boolean
}

export interface UserSignIn extends UserDataStatus{
    accessToken:string,
    refreshToken:string,
    
}
export type UserDetails={
    _id:string,
    name:string,
    email:string,
    role:string,
    refreshToken:string,
    accessToken:string

}