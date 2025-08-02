import React from "react";
import BlazzePizza from "../assets/blaze_pizza.png";
import { IoMdTime } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";

const Restaurant = () => {
  const foodItems = [
    { img: BlazzePizza, name: "Blaze Pizza", time: "11.00 AM - 10.00 PM" },
    { img: BlazzePizza, name: "Pizza Ranch", time: "09.00 AM - 10.00 PM" },
    { img: BlazzePizza, name: "	Dion’s Pizza Hut", time: "10.00 AM - 12.00 PM" },
    { img: BlazzePizza, name: "Royel Burger", time: "11.00 AM - 10.00 PM" },
    { img: BlazzePizza, name: "KFC Restaurant", time: "09.00 AM - 10.00 PM" },
    { img: BlazzePizza, name: "Star Food", time: "10.00 AM - 12.00 PM" },
  ];
  return (
    <div data-aos="fade-up" className="container pt-[30px]">
        <h2 className="capitalize text-center section-title">Top Food <span>restaurant</span></h2>
        <div className="grid grid-cols-3 gap-[30px] mt-[30px]">
          {foodItems.map((item, index) => {
            return (
              <div key={index} className="bg-white rounded-[55px] rounded-bl-[5px] w-[361px]">
                <img src={item.img} alt="img" className="w-full" />
                <div className="p-[20px]">
                <h3 className="text-[20px] text-[#363853] ">{item.name}</h3>
                <div className="flex items-center justify-between mt-[10px]">
                  <p className="flex items-center gap-2 text-[18px] opacity-90 text-[#363853]">
                    <IoMdTime /> {item.time}
                  </p>
                  <button className="bg-[#FF6838] text-white px-[30px] py-[10px] mr-[10px] rounded-[50px] rounded-br-[5px] cursor-pointer opacity-70 hover:opacity-100">
                    <FaArrowRight />
                  </button>
                </div>
                </div>
              </div>
            );
          })}
        </div>
    </div>
  );
};

export default Restaurant;
