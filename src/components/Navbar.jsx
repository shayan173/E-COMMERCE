import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { items } from './Data';
import { FaShoppingCart } from "react-icons/fa";

const Navbar = ({ setData, cart }) => {
  const uselocation=useLocation()
   const navigate = useNavigate();
    const [serachTerm, setSerachTerm] = useState(" ")



  const filterByCategory = (category) => {
    const element = items.filter(
      (product) => product.category === category
    );
    console.log("Filtered items:", element);
    setData(element);
  };
   const filterByPrice = (price) => {
    const element = items.filter((product) => product.price >= price);
    setData(element);
  };

  const handleSubmit = (e) => {
      e.preventDefault();
      navigate(`/search/ ${serachTerm}`)

  }

  return (
    <>
      <header className="sticky-top">
        <div className="nav-bar">
          <Link to="/" className="brand">E-Cart</Link>

          <form 
          onSubmit={handleSubmit}
          className="search-bar">
            <input
            value={serachTerm}
            onChange={(e) => setSerachTerm(e.target.value)} 
            type="text"
             placeholder="Search Product"
              />
          </form>

          <Link to="/cart" className="cart">
          
          <button type="button" className="btn btn-primary position-relative">
 <FaShoppingCart/>
  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
    {cart.length}
    <span className="visually-hidden">unread messages</span>
  </span>
</button>
          
          </Link>
        </div>

        {/* Filter bar — show only on Home page */}
{location.pathname === "/" && (
  <div className="nav-bar-wrapper">
    <div className="item">Filter by {"->"}</div>
    <div onClick={() => setData(items)} className="item">
      No Filter
    </div>

    <div onClick={() => filterByCategory("mobiles")} className="item">
      Mobiles
    </div>

    <div onClick={() => filterByCategory("laptops")} className="item">
      Laptops
    </div>

    <div onClick={() => filterByCategory("tablets")} className="item">
      Tablets
    </div>

    <div onClick={() => filterByPrice(29999)} className="item">
      Above ₹29,999
    </div>
    <div onClick={() => filterByPrice(49999)} className="item">
      Above ₹49,999
    </div>
    <div onClick={() => filterByPrice(69999)} className="item">
      Above ₹69,999
    </div>
    <div onClick={() => filterByPrice(89999)} className="item">
      Above ₹89,999
    </div>
  </div>
)}

      </header>
    </>
  );
};

export default Navbar;
