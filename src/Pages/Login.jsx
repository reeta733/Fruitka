import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import LoginSchema from "../schemas/LoginSchema";
import axios from "axios";
import { API_URL } from "../constants/API_URL";
import { Spinner } from "react-bootstrap";

const Login = () => {
  let navigate = useNavigate();
  let [errMsg, setErrMgs] = useState("");
  const [loading, setLoading] = useState(false);

  let loginFrm = useFormik({
    validationSchema: LoginSchema,
    initialValues: {
      email: "",
      password: "",
    },
    onSubmit: (formData) => {
      setLoading(true); // Start loading spinner
      axios
        .post(`${API_URL}/auth`, formData)
        .then((response) => {
          if (response.data.success === true) {
            let token = response.data.token;
            let name = response.data.name;
            localStorage.setItem("access-user", token);
            localStorage.setItem("name", name);
            navigate("/Myprofile");
          } else {
            if (response.data.errType === 1) {
              setErrMgs("This Email Id and Password is Incorrect!");
            }
            if (response.data.errType === 2) {
              setErrMgs("This Password is Incorrect!");
            }
            if (response.data.errType == 3) {
              setErrMgs(
                "You are Deactive now.... Please Contact our Support Team !"
              );
            }
          }
        })

        .finally(() => setLoading(false));
    },
  });

  return (
    <>
      <div className="breadcrumb-section breadcrumb-bg">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="breadcrumb-text">
                <p>We sale fresh fruits</p>
                <h1>Login</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <form onSubmit={loginFrm.handleSubmit}>
        <div className="container my-5">
          <div className="row ">
            <div className="col-md-8 offset-md-3 my-5">
              <div className="card" style={{ backgroundColor: "#051922" }}>
                <div className="card-header">
                  <h2 className="text-center text-white">Login</h2>
                  <small className="text-light">
                    For New User
                    <NavLink to="/signup"> Click here</NavLink>
                  </small>
                </div>
                <div className="card-body">
                  <div className="form-group">
                    <label className="text-light" htmlFor="email">
                      Username/Email
                    </label>
                    <input
                      name="email"
                      onChange={loginFrm.handleChange}
                      type="text"
                      className={
                        "form-control" +
                        (loginFrm.touched.email && loginFrm.errors.email
                          ? "is-invalid"
                          : "")
                      }
                      id="email"
                      placeholder="Enter your username or email"
                    />
                  </div>
                  <div className="form-group">
                    <label className="text-light" htmlFor="password">
                      Password
                    </label>
                    <input
                      name="password"
                      onChange={loginFrm.handleChange}
                      type="password"
                      className={
                        "form-control " +
                        (loginFrm.errors.password && loginFrm.touched.password
                          ? "is-invalid"
                          : "")
                      }
                      id="password"
                      placeholder="Enter your password"
                    />
                  </div>
                </div>
                <div className="card-footer text-center">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ backgroundColor: "#051922" }}
                    disabled={loading}
                  >
                    {loading ? (
                      <Spinner as="span" animation="border" size="sm" />
                    ) : (
                      "Login"
                    )}
                  </button>
                  <p className="text-danger">{errMsg ? errMsg : ""}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  );
};

export default Login;
