import React from "react";
import { API_PATH } from "../constants/API_URL";
import { NavLink } from "react-router-dom";

const ProductBox = ({ pro }) => {
  // console.log(pro)
  return (

    <div className="col-lg-4 col-md-12 mb-4 text-center">
      <div className="single-product-item">
        <div className="product-image">
          <NavLink href="single-product.html">
            <img src={`${API_PATH}/${pro.image}`} alt={pro.title || "Product"} />
          </NavLink>
        </div>
        <h3>{pro.title}</h3>
        <p className="product-price">
          <span>Per Kg</span> {pro.price}
        </p>
        <p>
          <small>{pro.category.name}</small>
        </p>
        <NavLink to ={`/detail/${pro._id}`} className="cart-btn">
           Detail
        </NavLink>
      </div>
    </div>
  );
};

export default ProductBox;
