import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../Components/Admin/Header";
import Footer from "../Components/Admin/Footer";

const AdminModule = () => {
  return (
    <>
      <Header />
      <div style={{ marginLeft: "300" }}>
        <div className="container">
        <Outlet />
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AdminModule;
