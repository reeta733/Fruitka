import React, { useEffect, useState } from "react";
import Service from "../Components/Service";
import Testimonial from "../Components/Testimonial";
import Slider from "../Components/Slider";
import ProductBox from "../Components/ProductBox";
import axios from "axios";
import { API_URL } from "../constants/API_URL";

const Home = () => {
  let [allPro, setAllPro] = useState([]);
  useEffect(() => {
    getAllPro();
  }, []);

  let getAllPro = async () => {
    let response = await axios.get(`${API_URL}/product`, {
      headers: { Authorization: "rohit" },
    });

    setAllPro(response.data);
  };

  return (
    <>
      <Slider />
      <Service />
      <div className="product-section mt-150 mb-150">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="section-title">
                <h3>
                  <span className="orange-text">Our</span> Products
                </h3>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Aliquid, fuga quas itaque eveniet beatae optio.
                </p>
              </div>
              {allPro.map((item) => (
                <ProductBox pro={item} key={item._id} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <Testimonial />
    </>
  );
};

export default Home;
