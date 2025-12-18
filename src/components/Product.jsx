import React from 'react'

import { Link } from 'react-router-dom'
import { toast } from "react-toastify";


function Product({ items, cart, setCart }) {
  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        // increase quantity
        return prev.map(p => p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p);
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });

    toast.success("✅ Item added to cart!", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
  };

  return (
    <div className="container my-5">
      <div className="row">
        {items.map(product => (
          <div key={product.id} className="col-lg-4 col-md-6 my-3 text-center">
            <div className="card" style={{ width: "18rem" }}>
              <Link to={`/product/${product.id}`} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <img src={product.imgSrc} className="card-img-top" alt={product.title}/>
              </Link>
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                <button className="btn btn-primary mx-3">₹ {product.price}</button>

                <button
                  onClick={() => addToCart(product)}
                  className="btn btn-warning"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


export default Product
