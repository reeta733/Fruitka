import React from "react";
import { NavLink } from "react-router-dom";

const Isloggedin = () => {
  return (
    <>
      <li>
        <NavLink to="#">{localStorage.getItem("name")}</NavLink>
        <ul className="sub-menu">
          <li>
            <NavLink to="/myprofile">Profile</NavLink>
          </li>
          <li>
            <NavLink to="/logout">Logout</NavLink>
          </li>
          <li>
            <NavLink to="/singup">Signup</NavLink>
          </li>
          <li>
            <NavLink to="/myorder">Myorder</NavLink>
          </li>
          <li>
            <NavLink to="/setting">Setting</NavLink>
          </li>
        </ul>
      </li>
    </>
  );
};

export default Isloggedin;
