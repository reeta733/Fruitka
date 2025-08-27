import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";

const Logout = () => {
  useEffect(()=>{
    localStorage.removeItem("access-admin");
  })
  
  return <Navigate to="/" />;
};

export default Logout;
