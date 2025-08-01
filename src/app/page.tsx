import { auth } from "@/auth";


export default async function Home() {

  const user=await auth()
  
  return (
   <div>
    <p>{user?.user?.email}</p>
     {JSON.stringify(user)}
   </div>
  );
}
