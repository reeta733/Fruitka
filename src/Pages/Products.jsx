import React,{useEffect,useState} from "react";
import axios from "axios";
import { API_URL } from "../constants/API_URL";
import ProductBox from "../Components/ProductBox";

const Products = () => {
  let [allPro, setAllPro] = useState([]);
  useEffect(() => {
    getAllPro();
  }, []);

  let getAllPro = async () => {
    let response = await axios.get(`${API_URL}/product`);
    // console.log(response.data)
    setAllPro(response.data);
  };

  return (
    <>
      {/* Breadcrumb Section */}
      <div className="breadcrumb-section breadcrumb-bg">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 text-center">
              <div className="breadcrumb-text">
                <p>Fresh and Organic</p>
                <h1>Shop</h1>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Section */}
      <div className="product-section mt-150 mb-150">
        <div className="container">
          {/* Product Filters */}
          <div className="row">
            <div className="col-md-6">
              <div className="product-filters">
                <ul>
                  <li className="active" data-filter="*">
                    All
                  </li>
                  <li data-filter=".berry">Berry</li>
                  <li data-filter=".lemon">Lemon</li>
                  <li data-filter=".strawberry">Strawberry</li>
                </ul>
              </div>
            </div>
          </div>

          {allPro.map((item) => (
            <ProductBox pro={item} key={item._id} />
          ))}

          {/* Pagination */}
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="pagination-wrap">
                <ul>
                  <li>
                    <a href="#">Prev</a>
                  </li>
                  <li>
                    <a href="#">1</a>
                  </li>
                  <li>
                    <a className="active" href="#">
                      2
                    </a>
                  </li>
                  <li>
                    <a href="#">3</a>
                  </li>
                  <li>
                    <a href="#">Next</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
