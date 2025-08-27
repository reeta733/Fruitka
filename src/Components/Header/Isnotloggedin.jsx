import React from "react";
import { NavLink } from "react-router-dom";

const Isnotloggedin = () => {
  return (
    <>
      <>
        <li className="nav-item">
          <NavLink className="nav-link" to="/login">
            Login
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to="/singup">
            Signup
          </NavLink>
        </li>
      </>
    </>
  );
};

export default Isnotloggedin;
