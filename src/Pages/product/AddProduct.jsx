import React, { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import ProSchema from  "../../schemas/ProductSchema"
import axios from "axios";
import { API_URL } from "../../constants/API_URL";

const AddProduct = () => {
  const navigate = useNavigate();
  const [allCate, setAllCate] = useState([]);
  const [allSubCate, setAllSubCate] = useState([]);
  const [loading, setLoading] = useState(false); // For loading states
  const imgField = useRef()
  useEffect(() => {
    getAllCate();
  }, []);

  const getAllCate = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/category`);
      setAllCate(response.data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const getAllSubCate = async (event) => {
    const id = event.target.value;
    if (!id) return; // Prevent unnecessary API calls
    try {
      const response = await axios.get(
        `${API_URL}/subcategory/getsubcatebycateid/${id}`
      );
      setAllSubCate(response.data);
    } catch (error) {
      console.error("Failed to fetch subcategories:", error);
    }
  };

  const proFrm = useFormik({
    validationSchema: ProSchema,
    initialValues: {
      title: "",
      price: "",
      detail: "",
      discount: "",
      quantity: "",
      category: "",
      subcategory: "",
      image: "",
    },
    onSubmit: async (formData) => {
      try {
        const myForm = new FormData();
        const img = imgField.current.files[0]
        myForm.append("photo", img); // Use file directly from Formik
        myForm.append("title", formData.title);
        myForm.append("price", formData.price); // Ensure it's a number
        myForm.append("detail", formData.detail);
        myForm.append("discount", formData.discount);
        myForm.append("quantity", formData.quantity); // Ensure it's an integer
        myForm.append("category", formData.category);
        myForm.append("subcategory", formData.subcategory);

        await axios.post(`${API_URL}/product`, myForm);
        navigate("/admin/product/view");
      } catch (error) {
        console.error("Failed to add product:", error);
      }
    },
  });

  return (
    <div className="container my-4">
      <form onSubmit={proFrm.handleSubmit}>
        <div className="row">
          <div className="col-md-12">
            <h4>Add New Product</h4>
          </div>
          <div className="col-md-8 offset-md-2">
            <div className="card mt-5 border border-dark">
              <div className="card-header bg-dark">
                <h5 className="text-light">Product</h5>
              </div>
              <div className="card-body">
                <div className="my-2">
                  <label>Product Title</label>
                  <input
                    name="title"
                    value={proFrm.values.title}
                    onChange={proFrm.handleChange}
                    onBlur={proFrm.handleBlur}
                    type="text"
                    className={
                      "form-control " +
                      (proFrm.errors.title && proFrm.touched.title
                        ? "is-invalid"
                        : "")
                    }
                  />
                  <span className="text-danger">
                    {proFrm.errors.title && proFrm.touched.title
                      ? proFrm.errors.title
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Price</label>
                  <input
                    name="price"
                    value={proFrm.values.price}
                    onChange={proFrm.handleChange}
                    onBlur={proFrm.handleBlur}
                    type="text"
                    className={
                      "form-control " +
                      (proFrm.errors.price && proFrm.touched.price
                        ? "is-invalid"
                        : "")
                    }
                  />
                  <span className="text-danger">
                    {proFrm.errors.price && proFrm.touched.price
                      ? proFrm.errors.price
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Image</label>
                  <input
                    name="image"
                    ref={imgField}
                    onChange={(e) =>
                      proFrm.handleChange(e)
                    }
                    
                    type="file"
                    className={
                      "form-control " +
                      (proFrm.errors.image && proFrm.touched.image
                        ? "is-invalid"
                        : "")
                    }
                  />
                  <span className="text-danger">
                    {proFrm.errors.image && proFrm.touched.image
                      ? proFrm.errors.image
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Category</label>
                  <select
                    name="category"
                    value={proFrm.values.category}
                    onChange={(event) => {
                      proFrm.handleChange(event);
                      getAllSubCate(event);
                    }}
                    // onBlur={proFrm.handleBlur}
                    className={
                      "form-control " +
                      (proFrm.errors.category && proFrm.touched.category
                        ? "is-invalid"
                        : "")
                    }
                  >
                    <option value="">Category</option>
                    {allCate.map((item) => (
                      <option value={item._id} key={item._id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-danger">
                    {proFrm.errors.category && proFrm.touched.category
                      ? proFrm.errors.category
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Sub-Category</label>
                  <select
                    name="subcategory"
                    value={proFrm.values.subcategory}
                    onChange={proFrm.handleChange}
                    // onBlur={proFrm.handleBlur}
                    className={
                      "form-control " +
                      (proFrm.errors.subcategory && proFrm.touched.subcategory
                        ? "is-invalid"
                        : "")
                    }
                  >
                    <option value="">Sub-Category</option>
                    {allSubCate.map((item) => (
                      <option value={item._id} key={item._id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-danger">
                    {proFrm.errors.subcategory && proFrm.touched.subcategory
                      ? proFrm.errors.subcategory
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Detail</label>
                  <textarea
                    name="detail"
                    value={proFrm.values.detail}
                    onChange={proFrm.handleChange}
                    // onBlur={proFrm.handleBlur}
                    className={
                      "form-control " +
                      (proFrm.errors.detail && proFrm.touched.detail
                        ? "is-invalid"
                        : "")
                    }
                  ></textarea>
                  <span className="text-danger">
                    {proFrm.errors.detail && proFrm.touched.detail
                      ? proFrm.errors.detail
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Discount</label>
                  <input
                    name="discount"
                    value={proFrm.values.discount}
                    onChange={proFrm.handleChange}
                    // onBlur={proFrm.handleBlur}
                    type="text"
                    className={
                      "form-control " +
                      (proFrm.errors.discount && proFrm.touched.discount
                        ? "is-invalid"
                        : "")
                    }
                  />
                  <span className="text-danger">
                    {proFrm.errors.discount && proFrm.touched.discount
                      ? proFrm.errors.discount
                      : ""}
                  </span>
                </div>
                <div className="my-2">
                  <label>Product Quantity</label>
                  <input
                    name="quantity"
                    value={proFrm.values.quantity}
                    onChange={proFrm.handleChange}
                    // onBlur={proFrm.handleBlur}
                    type="text"
                    className={
                      "form-control " +
                      (proFrm.errors.quantity && proFrm.touched.quantity
                        ? "is-invalid"
                        : "")
                    }
                  />
                  <span className="text-danger">
                    {proFrm.errors.quantity && proFrm.touched.quantity
                      ? proFrm.errors.quantity
                      : ""}
                  </span>
                </div>
              </div>
              <div className="card-footer bg-dark">
                <button
                  type="submit"
                  className="btn btn-light"
                  disabled={loading}
                >
                  {loading ? "Adding..." : "Add"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
