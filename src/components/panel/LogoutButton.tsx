"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const LogoutButton = () => {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("user");

    toast.success("با موفقیت خارج شدید");

    router.replace("/login");
  };

  return (
   <button className="nav-link" onClick={handleLogout} >
                   <span className="nav-icon"><i className="bi bi-exclamation-triangle" aria-hidden="true"></i></span>
                   <span className="nav-text">خروج</span>
                  
                 </button>
  );
};

export default LogoutButton;