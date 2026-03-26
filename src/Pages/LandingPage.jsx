import React from "react";
import "./LandingPage.css";
import { motion } from "framer-motion";

const products = [
  { id: 1, name: "Shoes", price: "$50" },
  { id: 2, name: "Watch", price: "$120" },
  { id: 3, name: "Bag", price: "$80" },
];

const LandingPage = () => {
  return (
    <div className="landing-container">
      <h1>Welcome to Shop</h1>

      <div className="products">
        {products.map((item) => (
          <motion.div
            key={item.id}
            className="card"
            whileHover={{ scale: 1.1 }}
          >
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Buy</button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;