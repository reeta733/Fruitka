import React from "react";
import { NavLink } from "react-router-dom";
import { useState, useRef } from "react";
import axios from "axios";

const About = () => {
  let x = useRef();
  let y = useRef();
  let file = useRef();

  let demo = () => {
    console.log(y.current);
    x.current.focus();
  };
  let upload = () => {
    let myfile = file.current.files[0];
    let form = new FormData();
    form.append("hello",myfile)
    axios.post("http://localhost:3000/api/v1/demo",form).then((response) => {
      console.log(response.data);
    });
  };
  return (
    <>
      <div className="breadcrumb-section breadcrumb-bg">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="breadcrumb-text">
                <p>We sale fresh fruits</p>
                <h1>About Us</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="feature-bg">
        <div className="container">
          <div className="row">
            <div className="col-lg-7">
              <div className="featured-text">
                <h2 className="pb-3">
                  Why <span className="orange-text">Fruitkha</span>
                </h2>
                <div className="row">
                  <div className="col-lg-6 col-md-6 mb-4 mb-md-5">
                    <div className="list-box d-flex">
                      <div className="list-icon">
                        <i className="fas fa-shipping-fast"></i>
                      </div>
                      <div className="content">
                        <h3>Home Delivery</h3>
                        <p>
                          sit voluptatem accusantium dolore mque laudantium,
                          totam rem aperiam, eaque ipsa quae ab illo.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 mb-5 mb-md-5">
                    <div className="list-box d-flex">
                      <div className="list-icon">
                        <i className="fas fa-money-bill-alt"></i>
                      </div>
                      <div className="content">
                        <h3>Best Price</h3>
                        <p>
                          sit voluptatem accusantium dolore mque laudantium,
                          totam rem aperiam, eaque ipsa quae ab illo.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 mb-5 mb-md-5">
                    <div className="list-box d-flex">
                      <div className="list-icon">
                        <i className="fas fa-briefcase"></i>
                      </div>
                      <div className="content">
                        <h3>Custom Box</h3>
                        <p>
                          sit voluptatem accusantium dolore mque laudantium,
                          totam rem aperiam, eaque ipsa quae ab illo.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6">
                    <div className="list-box d-flex">
                      <div className="list-icon">
                        <i className="fas fa-sync-alt"></i>
                      </div>
                      <div className="content">
                        <h3>Quick Refund</h3>
                        <p>
                          sit voluptatem accusantium dolore mque laudantium,
                          totam rem aperiam, eaque ipsa quae ab illo.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="shop-banner">
        <div className="container">
          <h3>
            December sale is on! <br /> with big{" "}
            <span className="orange-text">Discount...</span>
          </h3>
          <div className="sale-percent">
            <span>
              Sale! <br /> Upto
            </span>
            50% <span>off</span>
          </div>
          <NavLink to="shop.html" className="cart-btn btn-lg">
            Shop Now
          </NavLink>
        </div>
      </section>

      <div className="mt-150">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="section-title">
                <h3>
                  Our <span className="orange-text">Team</span>
                </h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Aliquid, fuga quas itaque eveniet beatae optio.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="single-team-item">
                <div className="team-bg team-bg-1"></div>
                <h4>
                  Jimmy Doe <span>Farmer</span>
                </h4>
                <ul className="social-link-team">
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-facebook-f"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-twitter"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-instagram"></i>
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="single-team-item">
                <div className="team-bg team-bg-2"></div>
                <h4>
                  Marry Doe <span>Farmer</span>
                </h4>
                <ul className="social-link-team">
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-facebook-f"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-twitter"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-instagram"></i>
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 offset-md-3 offset-lg-0">
              <div className="single-team-item">
                <div className="team-bg team-bg-3"></div>
                <h4>
                  Simon Joe <span>Farmer</span>
                </h4>
                <ul className="social-link-team">
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-facebook-f"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-twitter"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-instagram"></i>
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container my-5 " style={{ minHeight: "700px" }}>
        <div className="row">
          <div className="col-md-6">
            <input type="text " className="form-control" />
            <br></br>
            <input ref={x} type="text " className="form-control" />
            <br />
            <button onClick={demo}>click me</button>
            <br />
            <h1 ref={y}>Hello indore</h1>
            <br />
            <label for="myfile">Select a file:</label>
            <input
              ref={file}
              type="file"
              id="myfile"
              name="myfile"
              className="btn btn-info"
            />
            <br />
            <br />
            <button type="button " onClick={upload} className="btn btn-info">
              {"Upload "}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
