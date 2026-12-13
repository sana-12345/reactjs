import React from "react";
import { Link, NavLink, Outlet } from "react-router";
import "./header.css";

function Navbar() {
  return (
    <div>
      <div className="header">
        <div className="logo">
          <Link className="link" to="/">
            Logo
          </Link>
        </div>
        <div>
          <ul className="ul">
            <li>
              <NavLink className={({isActive})=>isActive?'custom-active link':'link'}  to="/">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/user/about">
                About
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/info">
                Info
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/college">
                College
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/users">
                Users
              </NavLink>
            </li>
            <li>
              <NavLink className="link" to="/users/list">
                List
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default Navbar;
