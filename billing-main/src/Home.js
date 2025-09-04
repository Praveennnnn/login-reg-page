import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

function Home() {
  const [close, setClose] = useState(false);

  function sidebarClose() {
    setClose(!close);
  }

  return (

    <div className="container-fluid bg-light min-vh-100">
      <span
        className="position-absolute text-white fs-2 top-0 start-0 m-3 cursor-pointer" onClick={sidebarClose}  >
        <i className="bi bi-filter-left px-2 bg-dark rounded"></i>
      </span>

      <div className={`${close ? "d-none" : "d-flex"} flex-column position-fixed top-0 start-0 p-3 bg-dark text-white vh-100`} style={{ width: "300px" }}>
        <div className="d-flex align-items-center justify-content-between mb-3">

          <div className="d-flex align-items-center">
            <i className="bi bi-app-indicator px-2 py-1 bg-primary rounded"></i>
            <h1 className="h6 fw-bold text-light ms-2 mb-0">Side Menu</h1>
          </div>
          <i  className="bi bi-x d-lg-none cursor-pointer" onClick={sidebarClose}></i>

        </div>

        <hr className="bg-secondary"/>

        <div className="input-group mb-3">
          <span className="input-group-text bg-secondary border-0 text-white">
            <i className="bi bi-search"></i>
          </span>
          <input  className="form-control bg-blue text-dark border-0"  placeholder="Search" />
        </div>

        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item">
            <a href="" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-house-door-fill me-2"></i>Home </a>
          </li>

          <li>
            <a href="Profile" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-people-fill me-2"></i> Users </a>
          </li>

          <li>
            <a href="" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-gear-fill me-2"></i>Settings </a>
          </li>

           <li>
            <a href="/example" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-box-arrow-right me-2"></i> Example</a>
          </li>

          <li>
            <a href="/" className="nav-link text-white d-flex align-items-center">
              <i className="bi bi-box-arrow-right me-2"></i> Logout</a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
