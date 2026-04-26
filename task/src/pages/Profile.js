import React from "react";
import Sidebar from "../components/Sidebar";

function Profile() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ padding: "20px" }}>
        <h2>Profile Page</h2>
        <p>This is profile page</p>
      </div>
    </div>
  );
}

export default Profile;
