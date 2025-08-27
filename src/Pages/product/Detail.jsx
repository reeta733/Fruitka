import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { API_URL, API_PATH } from "../../constants/API_URL";
import axios from "axios";
import { useParams } from "react-router-dom";
const Detail = () => {
  let param = useParams();
  let [pro, setPro] = useState({});
  useEffect(() => {
    
    if (param.id) {
      getProduct();
    }
  },[]);

  let getProduct = async () => {
    let response = await axios.get(`${API_URL}/product/${param.id}`);
    console.log(response.data[0]);
    setPro(response.data[0]);
  };
  return (
    <>
      {" "}
      <div className="breadcrumb-section breadcrumb-bg">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="breadcrumb-text">
                <p>See more Details</p>
                <h1>Single Product</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      {
        pro
        ?
        <div className="single-product mt-150 mb-150">
        <div className="container">
          <div className="row">
            <div className="col-md-5">
              <div className="single-product-img">
               <img src={`${API_PATH}/${pro.image}`}/>
              </div>
            </div>
            <div className="col-md-7">
              <div className="single-product-content">
                <h3>{pro.title}</h3>
                <p>{pro.category}</p>

                <div className="single-product-form">
                  <form action="index.html">
                    <input type="number" placeholder="0" />
                  </form>
                  <a href="cart.html" className="cart-btn">
                    <i className="fas fa-shopping-cart"></i> Add to Cart
                  </a>
                  <p>
                    <strong>Categories: </strong>Fruits, Organic
                  </p>
                </div>
                <h4>Share:</h4>
                <ul className="product-share">
                  <li>
                    <a href="">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <i className="fab fa-twitter"></i>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <i className="fab fa-google-plus-g"></i>
                    </a>
                  </li>
                  <li>
                    <a href="">
                      <i className="fab fa-linkedin"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      :
      ''
      }
      
    </>
    
  )
};

export default Detail;
