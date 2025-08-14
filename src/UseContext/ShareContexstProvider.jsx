import axios from "axios";
import { createContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

// إنشاء الـ Context
export const UserContext = createContext();

// الـ Provider اللي هيلف حوالين المشروع
export function UserProviderAPI({ children }) {
  const [user, setUser] = useState(null);
useEffect(()=>{
    if(localStorage.getItem("token"))
    {
        APILogin()
    }
},[])
  // دالة API لجيب بيانات المستخدم
  async function APILogin() {
    try {
      const { data } = await axios.get(`https://linked-posts.routemisr.com/users/profile-data`,
        {headers: {  token: localStorage.getItem("token"),
          },
        }
      );

      if (data.message === "success") {
        setUser(data.user); // تخزين بيانات المستخدم في الـ state
      }
    } catch (err) {
     toast.error("Error")
    }
  }

  return (
    <UserContext.Provider value={{ user, APILogin ,setUser}}>
      {children}
    </UserContext.Provider>
  );
}