import React from "react";
import { CiSearch } from "react-icons/ci";
import { FiShoppingCart } from "react-icons/fi";
import Logo from '../assets/logo.svg';
import Button from "./Button";

const Header = () => {
  const navItems = [
    { name: "Home", link: "#home" },
    { name: "Service", link: "#services" },
    { name: "Top Clients", link: "#client" },
    { name: "Contact", link: "#contact" },
  ];
  return (
    <div className='sticky w-full top-0 bg-[#EFEFFD] z-997'>
      <div className="container flex justify-between items-center py-[30px]">
        <div>
          <a href="#">
            <img src={Logo} alt="logo" className="w-[106px]" />
          </a>
        </div>
        <div className="flex items-center gap-[50px]">
          <div className="flex items-center gap-[50px]"> 
            {navItems.map((item, index) => (
              <a key={index} href={item.link} className="text-[#363853] hover:text-[#FF6838] transition-all duration-300">
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-[50px]">
            <a href="">
              <CiSearch className="text-[24px] hover:text-[#FF6838] transition-all duration-300" />
            </a>
            <a href="" className="relative">
              <FiShoppingCart className="text-[24px] hover:text-[#FF6838] transition-all duration-300" />
              <p className="absolute text-[10px] top-[-8px] right-[-8px] bg-[#FF6838] rounded-full text-white w-[14px] h-[14px] flex items-center justify-center">4</p>
            </a>
            <Button name='Sign Up' />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
