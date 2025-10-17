import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faBox,
  faPlusSquare,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";

function SideBar() {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Dashboard</h2>
      <ul className="sidebar-links">
        <li>
          <NavLink to="/dashboard/users">
            <FontAwesomeIcon icon={faUsers} className="icon" />
            <span>Users</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/user/add-user">
            <FontAwesomeIcon icon={faUserPlus} className="icon" />
            <span>New User</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/products">
            <FontAwesomeIcon icon={faBox} className="icon" />
            <span>Products</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/new-products">
            <FontAwesomeIcon icon={faPlusSquare} className="icon" />
            <span>New Product</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default SideBar;
