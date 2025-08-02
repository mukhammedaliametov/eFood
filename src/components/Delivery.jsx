import React from "react";
import DeliveryImg from "../assets/delivery.png";
import DeliveryIcon from "../assets/delivery_icon.png";
import DeliveryResturant from "../assets/delivery_resturent.png";
import DeliveryTime from "../assets/delivery_time.png";

const Delivery = () => {
  return (
    <div data-aos="fade-up" className="container py-[40px]">
      <div className="flex items-center justify-between">
        <div>
          <img src={DeliveryImg} alt="delivery-img" className="w-[650px]" />
        </div>
        <div className="w-[450px]">
          <h2 className="capitalize section-title mb-[20px]">
            <span>Stay</span> at home, we will Provide <span>good food</span>
          </h2>
          <p className="text-[18px] text-[#363853] my-[10px] opacity-90">
            We provide tasty food and superfast delivery at your home. Let’s use
            our services right now and get discounts of up to 50%.
          </p>
          <div className="my-[25px]">
            <div className="text-[20px] text-[#363853] flex items-center gap-[10px]">
              <img src={DeliveryTime} alt="delivery_icon" />
              <p>fasted delivery in 30 Minutes</p>
            </div>
            <div className="text-[20px] text-[#363853] flex items-center gap-[10px] my-[20px]">
              <img src={DeliveryIcon} alt="" />
              <p>300+ delivery men</p>
            </div>
            <div className="text-[20px] text-[#363853] flex items-center gap-[10px]">
              <img src={DeliveryResturant} alt="" />
              <p>500+ restaurant & cafe shop</p>
            </div>
          </div>
          <button className="bg-[#FF7A50] text-white px-[45px] py-[15px] rounded-[40px] rounded-br-[0px] cursor-pointer opacity-70 hover:opacity-100">See more</button>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
