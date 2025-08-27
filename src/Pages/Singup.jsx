import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import axios from "axios";
import { API_URL } from "../constants/API_URL.JS";

import SingupSchema from "../schemas/SingupSchema";

const Singup = () => {
  let navigate = useNavigate();
  let [allState, setAllState] = useState([]);
  let [allCity, setAllCity] = useState([]);
  let [showSpinner, setShowSpinner] = useState(false);

  useEffect(() => {
    axios.get(`${API_URL}/city/getstate`).then((response) => {
      setAllState(response.data);
    });
  }, []);

  let singupFrm = useFormik({
    validationSchema: SingupSchema,
    initialValues: {
      name: "",
      email: "",
      password: "",
      repassword: "",
      gender: "",
      state: "",
      city: "",
      address: "",
      contact: "",
    },
    onSubmit: (formdata) => {
      setShowSpinner(true);
      axios.post(`${API_URL}/signup`, formdata).then((response) => {
        setShowSpinner(false);
        navigate("/login");
        // console.log(response.data);
      });
    },
  });

  let getAllCity = (e) => {
    let s = e.target.value;
    axios.get(`${API_URL}/city/getcity/${s}`).then((response) => {
      setAllCity(response.data);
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
                <h1>User SingUp</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container my-5">
        <div className="row">
          <div className="col-md-8 offset-md-2 my-5">
            <div
              className="card shadow-lg"
              style={{ backgroundColor: "#051922", borderRadius: "8px" }}
            >
              <div className="card-header">
                <h2 className="text-center text-white">Sign Up</h2>
                <small className="text-light">
                  Already Registered User?
                  <NavLink to="/login"> Click here</NavLink>
                </small>
              </div>
              <div className="card-body ">
                <form onSubmit={singupFrm.handleSubmit}>
                  <div className="form-group mb-3">
                    <label className="text-light">Full Name</label>
                    <input
                      name="name"
                      onChange={singupFrm.handleChange}
                      placeholder="Enter Your Name"
                      value={singupFrm.values.name}
                      type="text"
                      className={
                        "form-control " +
                        (singupFrm.errors.name && singupFrm.touched.name
                          ? "is-invalid"
                          : "")
                      }
                    />
                    {singupFrm.touched.name && singupFrm.errors.name && (
                      <small className="text-light">
                        {singupFrm.errors.name}
                      </small>
                    )}
                  </div>

                  <div className="form-group mb-3">
                    <label className="text-light">Username/Email</label>
                    <input
                      name="email"
                      onChange={singupFrm.handleChange}
                      value={singupFrm.values.email}
                      type="text"
                      placeholder="Enter Your Email"
                      className={
                        "form-control " +
                        (singupFrm.errors.email && singupFrm.touched.email
                          ? "is-invalid"
                          : "")
                      }
                    />
                    {singupFrm.errors.email && singupFrm.touched.email ? (
                      <small className="text-light">
                        {singupFrm.errors.email}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-light">Password</label>
                    <div className="input-group">
                      <input
                        name="password"
                        onChange={singupFrm.handleChange}
                        value={singupFrm.values.password}
                        className={
                          "form-control " +
                          (singupFrm.errors.password &&
                          singupFrm.touched.password
                            ? "is-invalid"
                            : "")
                        }
                        placeholder="Enter your password"
                      />
                    </div>
                    {singupFrm.errors.password && singupFrm.touched.password ? (
                      <small className="text-light">
                        {singupFrm.errors.password}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="form-group mb-3">
                    <label className="text-light">Re-enter Password</label>
                    <input
                      name="repassword"
                      onChange={singupFrm.handleChange}
                      value={singupFrm.values.repassword}
                      type="password"
                      className={
                        "form-control " +
                        (singupFrm.errors.repassword &&
                        singupFrm.touched.repassword
                          ? "is-invalid"
                          : "")
                      }
                      placeholder="Re-enter your password"
                    />
                    {singupFrm.errors.repassword &&
                    singupFrm.touched.repassword ? (
                      <small className="text-light">
                        {singupFrm.errors.repassword}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-light">Address</label>
                    <textarea
                      name="address"
                      onChange={singupFrm.handleChange}
                      value={singupFrm.values.address}
                      className={
                        "form-control " +
                        (singupFrm.errors.address && singupFrm.touched.address
                          ? "is-invalid"
                          : "")
                      }
                      placeholder="Enter your address"
                      rows="2"
                    />
                    {singupFrm.errors.address && singupFrm.touched.address ? (
                      <small className="text-light">
                        {singupFrm.errors.address}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-light">Contact</label>
                    <input
                      name="contact"
                      onChange={singupFrm.handleChange}
                      value={singupFrm.values.contact}
                      type="text"
                      className={
                        "form-control " +
                        (singupFrm.errors.contact && singupFrm.touched.contact
                          ? "is-invalid"
                          : "")
                      }
                      placeholder="Enter your number"
                    />
                    {singupFrm.errors.contact && singupFrm.touched.contact ? (
                      <small className="text-light">
                        {singupFrm.errors.contact}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-light" htmlFor="gender">
                      Gender
                    </label>
                    <select
                      name="gender"
                      onChange={singupFrm.handleChange}
                      value={singupFrm.values.gender}
                      id="gender"
                      className={
                        "form-control " +
                        (singupFrm.errors.gender && singupFrm.touched.gender
                          ? "is-invalid"
                          : "")
                      }
                    >
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {singupFrm.errors.gender && singupFrm.touched.gender ? (
                      <small className="text-light">
                        {singupFrm.errors.gender}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-light">State</label>
                    <select
                      name="state"
                      onChange={(e) => {
                        getAllCity(e);
                        singupFrm.handleChange(e);
                      }}
                      value={singupFrm.values.state}
                      className={
                        "form-control " +
                        (singupFrm.errors.state && singupFrm.touched.state
                          ? "is-invalid"
                          : "")
                      }
                    >
                      <option>Select</option>
                      {allState.map((item) => (
                        <option>{item}</option>
                      ))}
                    </select>
                    {singupFrm.errors.state && singupFrm.touched.state ? (
                      <small className="text-light">
                        {singupFrm.errors.state}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="form-group mb-3">
                    <label className="text-light">City</label>
                    <select
                      name="city"
                      onChange={singupFrm.handleChange}
                      value={singupFrm.values.city}
                      className={
                        "form-control " +
                        (singupFrm.errors.city && singupFrm.touched.city
                          ? "is-invalid"
                          : "")
                      }
                    >
                      <option>Select City</option>
                      {allCity.map((item) => (
                        <option>{item.name}</option>
                      ))}
                    </select>
                    {singupFrm.errors.city && singupFrm.touched.city ? (
                      <small className="text-light">
                        {singupFrm.errors.city}
                      </small>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="card-footer text-center">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ backgroundColor: "#051922" }}
                    >
                      Sign Up
                      {showSpinner ? (
                        <span className="spinner-border spinner-border-sm"></span>
                      ) : (
                        ""
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Singup;
