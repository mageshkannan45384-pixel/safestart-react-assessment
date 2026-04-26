import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Sidebar() {
  const user = useSelector((state) => state.user.user);
  return (
    <div className="sidebar">
      <h3>Dashboard</h3>
      <p>User: {user?.name}</p>
      <Link to="/products">Products</Link>
      <Link to="/profile">Profile</Link>
    </div>
  );
}

export default Sidebar;
