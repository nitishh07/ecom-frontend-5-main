import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  useContext,
  useEffect,
  useState,
} from "react";

import AppContext from "../Context/Context";

import axios from "../axios";

const Product = () => {

  const { id } = useParams();

  const {
    addToCart,
    removeFromCart,
    refreshData,
  } = useContext(AppContext);

  const [product, setProduct] =
    useState(null);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const response = await axios.get(
          `http://localhost:8080/api/product/${id}`
        );

        setProduct(response.data);

      } catch (error) {

        console.error(
          "Error fetching product:",
          error
        );
      }
    };

    fetchProduct();

  }, [id]);

  const deleteProduct = async () => {

    try {

      await axios.delete(
        `http://localhost:8080/api/product/${id}`
      );

      removeFromCart(id);

      alert(
        "Product deleted successfully"
      );

      refreshData();

      navigate("/");

    } catch (error) {

      console.error(
        "Error deleting product:",
        error
      );
    }
  };

  const handleEditClick = () => {

    navigate(
      `/product/update/${id}`
    );

  };

  const handleAddToCart = () => {

    addToCart(product);

    alert(
      "Product added to cart"
    );
  };

  if (!product) {

    return (
      <h2
        className="text-center"
        style={{
          padding: "10rem",
        }}
      >
        Loading...
      </h2>
    );
  }

  return (
    <>
      <div
        className="containers"
        style={{
          display: "flex",
          gap: "2rem",
          padding: "2rem",
          flexWrap: "wrap",
        }}
      >

        <img
          className="left-column-img"
          src={product.imageUrl}
          alt={product.imageName}
          style={{
            width: "45%",
            minWidth: "300px",
            height: "450px",
            objectFit: "cover",
            borderRadius: "10px",
            boxShadow:
              "0 4px 8px rgba(0,0,0,0.1)",
          }}
        />

        <div
          className="right-column"
          style={{
            flex: "1",
            minWidth: "300px",
          }}
        >

          <div className="product-description">

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
              }}
            >

              <span
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "lighter",
                }}
              >
                {product.category}
              </span>

              <p
                className="release-date"
                style={{
                  marginBottom: "2rem",
                }}
              >

                <h6>
                  Listed :
                  <span>
                    {" "}
                    <i>
                      {
                        product.releaseDate
                          ? new Date(
                              product.releaseDate
                            ).toLocaleDateString()
                          : "No Date"
                      }
                    </i>
                  </span>
                </h6>

              </p>

            </div>

            <h1
              style={{
                fontSize: "2rem",
                marginBottom: "0.5rem",
                textTransform:
                  "capitalize",
                letterSpacing: "1px",
              }}
            >
              {product.name}
            </h1>

            <i
              style={{
                marginBottom: "3rem",
                display: "block",
              }}
            >
              {product.brand}
            </i>

            <p
              style={{
                fontWeight: "bold",
                fontSize: "1rem",
                margin:
                  "10px 0px 0px",
              }}
            >
              PRODUCT DESCRIPTION :
            </p>

            <p
              style={{
                marginBottom: "1rem",
              }}
            >
              {product.description}
            </p>

          </div>

          <div className="product-price">

            <span
              style={{
                fontSize: "2rem",
                fontWeight: "bold",
                display: "block",
                marginBottom: "1rem",
              }}
            >
              ₹ {product.price}
            </span>

            <button
              className={`cart-btn ${
                !product.available
                  ? "disabled-btn"
                  : ""
              }`}
              onClick={handleAddToCart}
              disabled={!product.available}
              style={{
                padding: "1rem 2rem",
                fontSize: "1rem",
                backgroundColor:
                  "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginBottom: "1rem",
              }}
            >

              {product.available
                ? "Add to cart"
                : "Out of Stock"}

            </button>

            <h6
              style={{
                marginBottom: "1rem",
              }}
            >

              Stock Available :{" "}

              <i
                style={{
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                {product.quantity}
              </i>

            </h6>

          </div>

          <div
            className="update-button"
            style={{
              display: "flex",
              gap: "1rem",
            }}
          >

            <button
              className="btn btn-primary"
              type="button"
              onClick={handleEditClick}
              style={{
                padding: "1rem 2rem",
                fontSize: "1rem",
                backgroundColor:
                  "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Update
            </button>

            <button
              className="btn btn-danger"
              type="button"
              onClick={deleteProduct}
              style={{
                padding: "1rem 2rem",
                fontSize: "1rem",
                backgroundColor:
                  "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>

          </div>

        </div>

      </div>
    </>
  );
};

export default Product;