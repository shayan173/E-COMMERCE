// ProductDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify"; // optional

const ProductDetails = ({ cart = [], setCart, items = [] }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // find product by id (string/number safe)
    const found = items.find((p) => String(p.id) === String(id));
    setProduct(found || null);
    console.log("ProductDetails: found product", found);
    console.log("ProductDetails props - cart:", cart, "setCart:", typeof setCart);
  }, [id, items]);

  const addToCart = (p) => {
    console.log("addToCart called with:", p);
    if (!p) { console.warn("No product to add"); return; }
    if (typeof setCart !== "function") {
      console.error("setCart is not provided. Check App.jsx route props.");
      return;
    }

    setCart((prev) => {
      // optional dedupe/increment logic
      const exists = prev.find((x) => x.id === p.id);
      if (exists) {
        return prev.map((x) =>
          x.id === p.id ? { ...x, quantity: (x.quantity || 1) + 1 } : x
        );
      }
      return [...prev, { ...p, quantity: 1 }];
    });

    if (toast && toast.success) toast.success("Added to cart");
  };

  if (!product) {
    return (
      <div className="container mt-5">
        <h3>Product not found</h3>
        <button className="btn btn-link" onClick={() => navigate("/")}>
          Back to products
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-md-5 text-center">
          <img
            src={product.imgSrc || product.img || product.image}
            alt={product.title}
            className="img-fluid"
            style={{ maxHeight: 380 }}
          />
        </div>

        <div className="col-md-7 text-center">
          <h1 className="display-5">{product.title}</h1>
          <p className="lead">{product.description}</p>

          <div className="d-flex justify-content-center gap-3">
            <button className="btn btn-primary">₹ {product.price}</button>

            <button
              className="btn btn-warning"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
