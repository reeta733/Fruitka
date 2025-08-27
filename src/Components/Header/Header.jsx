import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Isnotloggedin from "./Isnotloggedin";
import Isloggedin from "./Isloggedin";
import axios from "axios";
import { API_URL } from "../../constants/API_URL";

import "./Header.css";

const Header = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const userName = localStorage.getItem("name");
  const isUserLoggedIn = !!localStorage.getItem("access-user");

  useEffect(() => {
    axios
      .get(`${API_URL}/category`)
      .then((response) => {
        setCategories(response.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
        setIsLoading(false);
      });
  }, []);

  return (
    <div className="top-header-area" id="sticker">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 col-sm-12 text-center">
            <div className="main-menu-wrap">
              <div className="site-logo">
                <NavLink to="/">
                  <img src="/public/assets/img/logo.png" alt="Company Logo" />
                </NavLink>
              </div>

              <nav className="main-menu">
                <ul>
                  <li>
                    <NavLink to="/">Home</NavLink>
                  </li>
                  <li>
                    <NavLink to="/about">About</NavLink>
                  </li>
                  <li>
                    <NavLink to="/contact">Contact</NavLink>
                  </li>
                  <li>
                    <NavLink to="/products">Product</NavLink>
                  </li>

                  <li>
                    <NavLink to="#">Category</NavLink>
                    <ul className="sub-menu">
                      {isLoading ? (
                        <li>Loading...</li>
                      ) : (
                        categories.map((item) => (
                          <li key={item.id}>
                            <NavLink to={`/category/${item.id}`}>
                              {item.name}
                            </NavLink>
                          </li>
                        ))
                      )}
                    </ul>
                  </li>
                  {isUserLoggedIn ? <Isloggedin /> : <Isnotloggedin />}
                  <li>
                    <NavLink className="shopping-cart" to="/cart">
                      <i className="fas fa-shopping-cart"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="checkout" to="/checkout">
                      <i className="fas fa-credit-card"></i>
                    </NavLink>
                  </li>
                </ul>
              </nav>
              <div className="mobile-menu"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
