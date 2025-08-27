import React, { useEffect } from "react";
import { Routes, Route, useNavigate, Outlet } from "react-router-dom";

import Home from "../Pages/Home";
import About from "../Pages/About";
import Login from "../Pages/Login";
import AdminLogin from "../Pages/Admin/Login";
import AdminLogout from "../Pages/Admin/Logout";
import Products from "../Pages/Products"


import Contact from "../Pages/Contact";
import Cart from "../Pages/Cart";
import CheckOut from "../Pages/CheckOut";

import Logout from "../Pages/User/Logout";
import Myorder from "../Pages/User/Myorder";
import MyProfile from "../Pages/User/Myprofile";
import UpdateProfile from "../Pages/User/UpdateProfile"
import Setting from "../Pages/User/Setting";
import Singup from "../Pages/Singup"

import UserModules from "../modules/UserModules";
import AdminModule from "../modules/AdminModule";
import Dashboard from "../Pages/Admin/Dashboard";
import Settings from "../Pages/Admin/Setting";
import Users from "../Pages/Admin/Users";
import AddCategory from "../Pages/Admin/category/AddCategory";
import ViewCategory from "../Pages/Admin/category/ViewCategory";
import ViewSubCategory from "../Pages/Subcategory/ViewSubCategory";
import AddSubCategory from "../Pages/Subcategory/AddSubCategory";
import AddProduct from "../Pages/product/AddProduct";
import ViewProcduct from "../Pages/product/ViewProcduct";
import ChangePass from "../Pages/User/ChangePass";
import Detail from "../Pages/product/Detail";


const AllRoute = () => {
  return (
    <Routes>
      <Route path="" element={<UserModules />}>
        <Route path="" element={<Home />} />
        <Route path="About" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="detail/:id" element={<Detail />} />

      

        <Route path="Login" element={<Login />} />
        <Route path="singup" element={<Singup />} />
        <Route path="" element={<UserProtectedRoute />}>
          <Route path="myprofile" element={<MyProfile />} />
          <Route path="changepass" element={<ChangePass />} />
          <Route path="updateprofile" element={<UpdateProfile />} />
          <Route path="setting" element={<Setting />} />
          <Route path="myorder" element={<Myorder />} />
          <Route path="logout" element={<Logout />} />
        </Route>
        <Route path="Contact" element={<Contact />} />
        <Route path="Cart" element={<Cart />} />
        <Route path="checkout" element={<CheckOut />} />
      </Route>
      <Route path="admin" element={<AdminModule />}>
        <Route path="" element={<AdminLogin />} />
        <Route path="" element={<AdminProtactedRoutes />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="logout" element={<AdminLogout />} />
          <Route path="setting" element={<Settings />} />

          <Route path="category/add" element={<AddCategory />} />
          <Route path="category/view" element={<ViewCategory />} />


          <Route path="product/add" element={<AddProduct />} />
          <Route path="product/view" element={<ViewProcduct />} />  
          <Route path = "category/edit/:a" element= {<AddCategory/>}/>
          <Route path="subcategory/view" element={<ViewSubCategory />} />
          <Route path="subcategory/add" element={<AddSubCategory />} />
          <Route path="subcategory/edit/:id" element={<AddSubCategory />} />


          <Route path="users" element={<Users />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AllRoute;

let UserProtectedRoute = () => {
  let navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("access-user")) {
      navigate("/login");
    }
  }, []);
  return (
    <>
      <Outlet />
    </>
  );
};

let AdminProtactedRoutes = () => {
  let navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("access-admin")) {
      navigate("/");
    }
  }, []);

  return <Outlet />;
};
