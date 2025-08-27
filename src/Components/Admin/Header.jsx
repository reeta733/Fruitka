import React, { useState } from "react";
import "./Header.css";
import { NavLink } from "react-router-dom";
import { AiFillDashboard } from "react-icons/ai";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { MdProductionQuantityLimits } from "react-icons/md";

const Header = () => {
  const [isCategoryOpen, setCategoryOpen] = useState(false);
  const [isSubCategoryOpen, setSubCategoryOpen] = useState(false);
  const [isProductOpen, setProductOpen] = useState(false);

  const handleToggleCategory = () => setCategoryOpen(!isCategoryOpen);
  const handleToggleSubCategory = () => setSubCategoryOpen(!isSubCategoryOpen);
  const handleToggleProduct = () => setProductOpen(!isProductOpen);

  return (
    <div className="nav-side-menu">
      <div className="brand">Administrator</div>

      {/* Sidebar Menu */}
      {localStorage.getItem("access-admin") && (
        <div className="menu-list">
          <ul id="menu-content" className="menu-content">
            <li>
              <NavLink to="/admin/dashboard">
                <AiFillDashboard size={25} /> Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/users">
                <i className="fa fa-users" aria-hidden="true"></i> Users
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/setting">
                <i className="fa fa-cog fa-lg"></i> Setting
              </NavLink>
            </li>

            {/* Category Menu */}
            <li onClick={handleToggleCategory}>
              <NavLink to="#">
                <i className="fa fa-list" aria-hidden="true"></i> Category
                <span
                  className={`arrow ${isCategoryOpen ? "open" : ""}`}
                ></span>
              </NavLink>
            </li>
            {isCategoryOpen && (
              <ul className={`sub-menu ${isCategoryOpen ? "show" : ""}`}>
                <li>
                  <NavLink to="/admin/category/add">Add</NavLink>
                </li>
                <li>
                  <NavLink to="/admin/category/view">View</NavLink>
                </li>
              </ul>
            )}

            {/* Sub-Category Menu */}
            <li onClick={handleToggleSubCategory}>
              <NavLink to="#">
                <BiSolidCategoryAlt size={25} /> Sub-Category
                <span
                  className={`arrow ${isSubCategoryOpen ? "open" : ""}`}
                ></span>
              </NavLink>
            </li>
            {isSubCategoryOpen && (
              <ul className={`sub-menu ${isSubCategoryOpen ? "show" : ""}`}>
                <li>
                  <NavLink to="/admin/subcategory/add">Add</NavLink>
                </li>
                <li>
                  <NavLink to="/admin/subcategory/view">View</NavLink>
                </li>
              </ul>
            )}

            {/* Product Menu */}
            <li onClick={handleToggleProduct}>
              <NavLink to="#">
                <MdProductionQuantityLimits size={25} /> Product
                <span className={`arrow ${isProductOpen ? "open" : ""}`}></span>
              </NavLink>
            </li>
            {isProductOpen && (
              <ul className={`sub-menu ${isProductOpen ? "show" : ""}`}>
                <li>
                  <NavLink to="/admin/product/add">Add</NavLink>
                </li>
                <li>
                  <NavLink to="/admin/product/view">View</NavLink>
                </li>
              </ul>
            )}

            {/* Logout */}
            <li>
              <NavLink to="/admin/logout">
                <i className="fa fa-lock fa-lg"></i> Logout
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
