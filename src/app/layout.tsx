
import "../styles/globals.css";

import {Header} from '../layouts/Header'
import { TanstackProvider } from "@/providres/TanstackProvider";
import { ToastProvider } from "@/providres/ToastProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-red-300">
       <ToastProvider>
         <TanstackProvider>
           
          <Header/>
          {children}
          
         </TanstackProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
