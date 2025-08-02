import React from 'react';
import Logo from '../assets/logo.svg';
import { CiLocationOn } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { CiMail } from "react-icons/ci";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { FaPinterest } from 'react-icons/fa6';

const Footer = () => {
    return (
    <div className='container'>
        <div className="flex flex-col md:flex-row px-[25px] md:px-[0px] items-top justify-between gap-[20px] py-[40px]">
      <div className="flex flex-col gap-[15px] w-[350px]">
        <img src={Logo} alt="logo" className="w-[106px]" />
        <div>
            <div className='flex items-center gap-[5px] text-[18px] my-[15px] text-[#363853]'>
                <CiLocationOn className='text-[24px]' />
                <p>Dhaka, Bangladesh</p>
            </div>
            <div className='flex items-center gap-[5px] text-[18px] my-[15px] text-[#363853]'>
                <FiPhone className='text-[24px]' />
                <p>0943833399</p>
            </div>
            <div className='flex items-center gap-[5px] text-[18px] my-[15px] text-[#363853]'>
                <CiMail className='text-[24px]' />
                <p>support@efood.com</p>
            </div>
        </div>
        <div className="flex items-center gap-[15px] text-[#363853]">
          <FaFacebook className='bg-[#aaa] text-[40px] rounded-full p-[10px] cursor-pointer' />
          <FaInstagram className='bg-[#aaa] text-[40px] rounded-full p-[10px] cursor-pointer' />
          <FaTwitter className='bg-[#aaa] text-[40px] rounded-full p-[10px] cursor-pointer' />
          <FaPinterest className='bg-[#aaa] text-[40px] rounded-full p-[10px] cursor-pointer' />
        </div>
      </div>
      <div className="flex flex-col gap-[15px] text-[16px]">
        <a href="" className='font-semibold'>Service</a>
        <a href="">How it works</a>
        <a href="">Home delivery</a>
        <a href="">Prducts</a>
        <a href="">Menu</a>
      </div>
      <div className="flex flex-col gap-[15px] text-[16px]">
        <a href="" className='font-semibold'>Company</a>
        <a href="">About Us</a>
        <a href="">News</a>
        <a href="">Our trusted partner</a>
        <a href="">New users FAQ</a>
      </div>
      <div className="flex flex-col gap-[15px] text-[16px]">
        <a href="" className='font-semibold'>Supports</a>
        <a href="">Help center</a>
        <a href="">Feedbcak</a>
        <a href="">Contact us</a>
        <a href="">Terms conditins</a>
      </div>
      <div className="flex flex-col gap-[15px] text-[16px]">
        <a href="" className='font-semibold'>Resources</a>
        <a href="">Download app</a>
        <a href="">Blog</a>
        <a href="">What’s new</a>
        <a href="">Sitemap</a>
      </div>
    </div>
    <div className='flex items-center justify-between border-t border-[#aaaaaa85] py-[30px] text-[#363853]'>
        <p>© 2021 EFood - All rights reserved.</p>
        <div className='flex items-center gap-[40px]'>
            <a href="">Privacy</a>
            <a href="">Security</a>
            <a href="">Terms</a>
        </div>
    </div>
    </div>
    );
};

export default Footer;