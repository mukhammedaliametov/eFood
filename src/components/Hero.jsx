import React from "react";
import HeroImg from "../assets/hero_img.png";
import Review from "../assets/review.png";
import Search from "../assets/search.png";
import Time from "../assets/time.png";
import SendShape from "../assets/send_shape.png";
import Sandwich from "../assets/sandwich.png";
import Button from "./Button";
import Spinner from "./Spinner";

const Hero = () => {
  return (
    <div className="container pt-[80px]" id="home">
      <Spinner />
      <div className="flex items-center justify-between">
        <div className="w-[500px]">
          <p className="capitalize text-[20px]/[150%] text-[#363853]">
            We provide super fast-delivery service. Let’s use our services right
            now and get discounts of up to 50%
          </p>
          <div className="my-[20px]">
            <Button name="Explore Food" />
            <a
              href=""
              className="ml-[20px] underline text-[18px] text-[#363853] hover:text-[#FF7A50]"
            >
              Download app
            </a>
          </div>
        </div>
        <div className="relative">
          <img src={HeroImg} alt="hero_img" className="w-[600px] ml-[-50px]" />
          <div>
            <img
              src={Review}
              alt="review-img"
              className="absolute w-[154px] top-[90px] left-[20px]"
            />
            <img
              src={Search}
              alt="search"
              className="absolute w-[60px] top-[10px] left-[150px]"
            />
            <img
              src={Time}
              alt="time"
              className="absolute top-[-30px] right-[70px]"
            />
            <img
              src={SendShape}
              alt="send-shape"
              className="absolute right-[40px] top-[10px]"
            />
            <img
              src={Sandwich}
              alt="sandwich"
              className="absolute w-[178px] top-[200px] right-[20px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
