import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../constants/API_URL";
// import { Navigate } from "react-router-dom";

const Login = () => {
    let navigate = useNavigate();
    useEffect(()=>{
    if(localStorage.getItem("access-admin")){
        navigate("/admin/dashboard");
    }

  },[])
  const [errMsg, setErrMsg] = useState("");


  // Validation schema using Yup
  const validationSchema = Yup.object({
    username: Yup.string()
      .required("Username is required")
      .min(3, "Username must be at least 3 characters long"),
    password: Yup.string()
      .required("Password is required")
      .min(3, "Password must be at least 3 characters long"),
  });

  const loginFrm = useFormik({
    initialValues: {
      email: "",
      password: ""
    },
    validationSchema, // Apply validation schema
    onSubmit: async (formData) => {
      try {
        let response = await axios.post(`${API_URL}/auth`, formData);
        let token = response.data.token;
        localStorage.setItem("access-admin", token);
        navigate("/admin/dashboard");

        // console.log(response.data);
      } catch (err) {
        if (err.status === 401) {
          if (err.response.data.errType == 1)
            setErrMsg("This User And Password is Incorrect ");
          if (err.response.data.errType == 2)
            setErrMsg("This Password is Incorrect ");
        }
      }
      if (err.status === 500) {
        console.log("Internal Server Error");
      }
    },
  });
  return (
    <div className="row">
      <div className="col-md-6 offset-md-6">
        <div className="card mt-5">
          <div className="card-header bg-dark text-light">
            <h4>Administrator Login</h4>
          </div>
          <form onSubmit={loginFrm.handleSubmit}>
            <div className="card-body">
              {errMsg && <div className="alert alert-danger">{errMsg}</div>}
              <div className="my-2">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className={`form-control ${
                    loginFrm.touched.username && loginFrm.errors.username
                      ? "is-invalid"
                      : ""
                  }`}
                  value={loginFrm.values.username}
                  onChange={loginFrm.handleChange}
                  onBlur={loginFrm.handleBlur}
                />
                {loginFrm.touched.username && loginFrm.errors.username && (
                  <div className="invalid-feedback">
                    {loginFrm.errors.username}
                  </div>
                )}
              </div>
              <div className="my-2">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className={`form-control ${
                    loginFrm.touched.password && loginFrm.errors.password
                      ? "is-invalid"
                      : ""
                  }`}
                  value={loginFrm.values.password}
                  onChange={loginFrm.handleChange}
                  onBlur={loginFrm.handleBlur}
                />
                {loginFrm.touched.password && loginFrm.errors.password && (
                  <div className="invalid-feedback">
                    {loginFrm.errors.password}
                  </div>
                )}
              </div>
              <div className="card-footer">
                <button type="submit" className="btn btn-dark">
                  Login
                </button>
                <p className="text danger text-center">
                  {" "}
                  {errMsg ? errMsg : ""}
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
