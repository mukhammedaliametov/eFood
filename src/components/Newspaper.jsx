import React from 'react';
import { IoIosSend } from "react-icons/io";

const Newspaper = () => {
    return (
        <div className='container py-[60px]' id='contact'>
            <div className='subs_bg rounded-[20px] flex flex-col justify-center items-center p-[40px]'>
                <h2 className='text-[40px] font-semibold text-white'>Subscribe to get the Latest Offer</h2>
                <p className='text-[16px] my-[15px] font-light text-white'>Get our daily updates by subscribing to our newspaper, please drop your email below</p>
                <div className='flex items-center justify-between bg-white px-[40px] py-[10px] pr-2 rounded-[40px] w-[70%] text-[18px]'>
                    <input type="email" placeholder='Enter your email addres' required className='outline-none w-full' />
                    <button className='flex items-center py-[15px] px-[30px] bg-[#FF6838] text-white gap-[10px] cursor-pointer rounded-[40px]'><IoIosSend />Subscribe</button>
                </div>
            </div>
        </div>
    );
};

export default Newspaper;