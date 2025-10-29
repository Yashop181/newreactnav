import React, { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import { BsCart } from "react-icons/bs";
import { FaRegHeart } from "react-icons/fa";
import { Link ,Outlet } from 'react-router-dom'; // Import Link from React Router
import logo2 from "../src/public/images/logo1.png";
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
        <nav className="navbar">
      <input type="checkbox" id="check" checked={isOpen} onChange={toggleNav} />
      <label htmlFor="check" className="checkbtn">
        <FaBars />
      </label>
      <label className="logo">
        <img src={logo2} alt="" />
      </label>
      <ul className={isOpen ? 'nav-links active' : 'nav-links'}>
        <li><Link to="/" className="nav-link">Home</Link></li>
        <li><Link to="/about" className="nav-link">About</Link></li>
        <li><Link to="/services" className="nav-link">Services</Link></li>
        <li><Link to="/gallery" className="nav-link"><BsCart />1</Link></li>
        <li><Link to="/contact" className="nav-link"><FaRegHeart />1</Link></li>
        <li><Link to="" className="nav-link"><button className='LoginButton'>Login</button></Link></li>
      </ul>
    </nav>
    <Outlet/>
    </>

  );
};

export default Navbar;
