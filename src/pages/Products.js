import React from "react";
import products from "../data/products.json";
import Sidebar from "../components/Sidebar";

function Products() {
  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <h2>Product List</h2>

        {products.map((item) => (
          <div className="product-card" key={item.id}>
            {item.name} - ₹{item.price}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
