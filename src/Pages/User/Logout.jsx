import React, { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Logout = () => {
  console.log("*************")
  // let navigate = useNavigate()
  useEffect(()=>{
    localStorage.removeItem("access-user");
// navigate('/')
  },[])
  return (
    // <div>Hello</div>
    <Navigate to={"/"} />
  )
};

export default Logout;
