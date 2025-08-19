import React from "react";
import { Link } from "react-router-dom";
export default function LeftNav() {
  return (
    <>
      <div class="list-group mt-1">
        <Link to="/admin-home" class="list-group-item list-group-item-action">
          Home
        </Link>
        <Link to="/admin-user" class="list-group-item list-group-item-action">
          User
        </Link>
        <Link
          to="/admin-maincategories"
          class="list-group-item list-group-item-action"
        >
          Maincatagaries
        </Link>

        <Link
          to="/admin-subcatogries"
          class="list-group-item list-group-item-action"
        >
          Subcatagries
        </Link>
        <Link to="/admin-brands" class="list-group-item list-group-item-action">
          Brands
        </Link>
        <Link
          to="/admin-products"
          class="list-group-item list-group-item-action"
        >
          Products
        </Link>

        <Link
          to="/admin-contactus"
          class="list-group-item list-group-item-action"
        >
          Contactus
        </Link>
        <Link
          to="/admin-newsletters"
          class="list-group-item list-group-item-action"
        >
          Newsletters
        </Link>
        <Link
          to="/admin-checkouts"
          class="list-group-item list-group-item-action"
        >
          Chectouts
        </Link>
      </div>
    </>
  );
}
