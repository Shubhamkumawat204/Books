import { Link } from "react-router-dom";

import { ShoppingCart } from "lucide-react";
const Navbar = ({ filterItem, len }) => {
  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 fixed-top">

      {/* Logo */}
      <img
        src="./store.png"
        alt=""
        width="50"
        height="50"
        className="me-4"
      />

      {/* Store Name */}
      <h2 className="text-white fw-bold me-4">
        All-In-One Store
      </h2>

      {/* Search Box */}
      <input
        type="search"
        placeholder="Search here"
        className="form-control w-25 me-4"
      />

      {/* Links */}
      <div className="navbar-nav d-flex flex-row gap-3">

        <Link
          to="/"
          className="nav-link text-white"
          onClick={() => filterItem("Home")}
        >
          Home
        </Link>

        <Link
          to="/Book"
          className="nav-link text-white"
          onClick={() => filterItem("book")}
        >
          Book
        </Link>

        <Link
          to="/Mobile"
          className="nav-link text-white"
          onClick={() => filterItem("mobile")}
        >
          Mobile
        </Link>

        <Link
          to="/Laptop"
          className="nav-link text-white"
          onClick={() => filterItem("laptop")}
        >
          Laptop
        </Link>

        <Link
          to="/Cart"
          className="nav-link text-warning fw-bold"
        >
          <ShoppingCart className="me-2" size={30} color="green" />
          Cart ({len})
        </Link>

      </div>

      {/* Button */}
      <button className="btn btn-primary ms-auto">
        Sign Up
      </button>

    </nav>
  );
};

export default Navbar;