import React from "react";
import Client1 from "../assets/client1.png";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";

const Client = () => {
  return (
    <div data-aos="fade-up" id="client" className="container">
      <h2 className="section-title capitalize text-center ">
        What Our Client Are <span>Saying</span>{" "}
      </h2>
      <div className="flex items-center justify-between mt-[30px]">
        <div>
          <img src={Client1} alt="client_img" className="ml-[-35px] w-[600px]" />
        </div>
        <div className="w-[651px]">
          <p className="text-[20px]/[40px] text-[#363853]">
            EFood has the most intriguing food order system in the country. UI
            in both their app and web Is very simple and easy to use, enhancing
            the UX. Their delivery men are also quite professional and knows the
            neighborhood well. Till now I never had to guide them to my address
            for delivery;{" "}
          </p>
          <div className="flex justify-between items-center my-[20px]">
            <div>
              <h3 className="text-[#FF6838] font-semibold text-[20px]">Anglina Jole</h3>
              <p className="text-[14px] text-[#aaa]">Food lover</p>
            </div>
            <div className="flex items-center gap-[15px] text-[30px]">
              <FaAngleLeft className="cursor-pointer" />
              <FaAngleRight className="text-[#FF6838] cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Client;
