"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";


const auth = () => {
  const router = useRouter()
  useEffect(() => {
    
    
   router.push("/admin/dashboard")
  }, [])
  
  return (
   <></>
  )
}

export default auth