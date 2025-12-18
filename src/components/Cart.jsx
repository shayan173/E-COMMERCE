import React from 'react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();

  // ✅ function to clear cart
  const handleClearCart = () => {
    setCart([]);
  };

  // ✅ function to handle checkout
  const handleCheckout = () => {
    alert('Proceeding to checkout...');
    // You can later navigate to a checkout page like:
    // navigate('/checkout');
  };

  return (
    <div className="container mt-4 d-flex flex-column align-items-center">
      {cart && cart.length > 0 ? (
        <>
          {/* ✅ Show cart items */}
          {cart.map((product, index) => (
            <div key={index} className="card mb-3" style={{ width: "700px" }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={product.imgSrc}
                    className="img-fluid rounded-start"
                    alt={product.title}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body text-center">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text">{product.description}</p>
                    <button className="btn btn-primary mx-3">
                      ₹ {product.price}
                    </button>
                    <button className="btn btn-warning">Buy Now</button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* ✅ Checkout & Clear Cart Buttons */}
          <div className="mt-3 text-center">
            <button className="btn btn-warning mx-2" onClick={handleCheckout}>
              Checkout
            </button>
            <button className="btn btn-danger mx-2" onClick={handleClearCart}>
              Clear Cart
            </button>
          </div>
        </>
      ) : (
        <div className="text-center mt-5">
          <h3 className="text-muted">Your cart is empty 🛒</h3>
          <button
            className="btn btn-success mt-3"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
