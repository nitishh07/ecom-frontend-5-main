import {
  useState,
  useEffect,
} from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

const UpdateProduct = () => {

  const { id } = useParams();

  const [product, setProduct] =
    useState({});

  const [image, setImage] =
    useState(null);

  const [updateProduct, setUpdateProduct] =
    useState({
      id: null,
      name: "",
      description: "",
      brand: "",
      price: "",
      category: "",
      releaseDate: "",
      available: false,
      quantity: "",
    });

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response =
          await axios.get(
            `http://localhost:8080/api/product/${id}`
          );

        setProduct(response.data);

        setUpdateProduct(response.data);

      } catch (error) {

        console.error(
          "Error fetching product:",
          error
        );
      }
    };

    fetchProduct();

  }, [id]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const updatedProduct =
        new FormData();

      updatedProduct.append(
        "product",

        new Blob(
          [JSON.stringify(updateProduct)],
          {
            type:
              "application/json",
          }
        )
      );

      // image optional
      if (image) {

        updatedProduct.append(
          "imageFile",
          image
        );
      }

      await axios.put(
        `http://localhost:8080/api/product/${id}`,

        updatedProduct,

        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        "Product updated successfully!"
      );

    } catch (error) {

      console.error(
        "Error updating product:",
        error
      );

      alert(
        "Failed to update product."
      );
    }
  };

  const handleChange = (e) => {

    const {
      name,
      value,
      type,
    } = e.target;

    setUpdateProduct({
      ...updateProduct,

      [name]:
        type === "number"
          ? Number(value)
          : value,
    });
  };

  const handleImageChange = (e) => {

    setImage(e.target.files[0]);

  };

  return (
    <div
      className="update-product-container"
    >

      <div
        className="center-container"
        style={{
          marginTop: "7rem",
        }}
      >

        <h1>Update Product</h1>

        <form
          className="row g-3 pt-1"
          onSubmit={handleSubmit}
        >

          <div className="col-md-6">

            <label className="form-label">
              <h6>Name</h6>
            </label>

            <input
              type="text"
              className="form-control"
              value={
                updateProduct.name || ""
              }
              onChange={handleChange}
              name="name"
            />

          </div>

          <div className="col-md-6">

            <label className="form-label">
              <h6>Brand</h6>
            </label>

            <input
              type="text"
              name="brand"
              className="form-control"
              value={
                updateProduct.brand || ""
              }
              onChange={handleChange}
              id="brand"
            />

          </div>

          <div className="col-12">

            <label className="form-label">
              <h6>Description</h6>
            </label>

            <input
              type="text"
              className="form-control"
              name="description"
              onChange={handleChange}
              value={
                updateProduct.description || ""
              }
              id="description"
            />

          </div>

          <div className="col-5">

            <label className="form-label">
              <h6>Price</h6>
            </label>

            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              value={
                updateProduct.price || ""
              }
              name="price"
              id="price"
            />

          </div>

          <div className="col-md-6">

            <label className="form-label">
              <h6>Category</h6>
            </label>

            <select
              className="form-select"
              value={
                updateProduct.category || ""
              }
              onChange={handleChange}
              name="category"
              id="category"
            >

              <option value="">
                Select category
              </option>

              <option value="Laptop">
                Laptop
              </option>

              <option value="Headphone">
                Headphone
              </option>

              <option value="Mobile">
                Mobile
              </option>

              <option value="Electronics">
                Electronics
              </option>

              <option value="Toys">
                Toys
              </option>

              <option value="Fashion">
                Fashion
              </option>

            </select>

          </div>

          <div className="col-md-4">

            <label className="form-label">
              <h6>Stock Quantity</h6>
            </label>

            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              value={
                updateProduct.quantity || ""
              }
              name="quantity"
              id="quantity"
            />

          </div>

          <div className="col-md-4">

            <label className="form-label">
              <h6>Release Date</h6>
            </label>

            <input
              type="date"
              className="form-control"
              value={
                updateProduct.releaseDate || ""
              }
              name="releaseDate"
              onChange={handleChange}
              id="releaseDate"
            />

          </div>

          <div className="col-md-8">

            <label className="form-label">
              <h6>Image</h6>
            </label>

            <img
              src={
                image
                  ? URL.createObjectURL(image)
                  : product.imageUrl
              }
              alt={product.imageName}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                padding: "5px",
                margin: "0",
              }}
            />

            <input
              className="form-control"
              type="file"
              onChange={
                handleImageChange
              }
              name="imageUrl"
              id="imageUrl"
            />

          </div>

          <div className="col-12">

            <div className="form-check">

              <input
                className="form-check-input"
                type="checkbox"
                name="available"
                id="gridCheck"
                checked={
                  updateProduct.available ||
                  false
                }
                onChange={(e) =>
                  setUpdateProduct({
                    ...updateProduct,

                    available:
                      e.target.checked,
                  })
                }
              />

              <label className="form-check-label">
                Product Available
              </label>

            </div>

          </div>

          <div className="col-12">

            <button
              type="submit"
              className="btn btn-primary"
            >
              Submit
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default UpdateProduct;