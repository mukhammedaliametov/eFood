import React from "react";
import MobileAppImg from "../assets/mobile_app.png";
import AppStore from "../assets/app_store.png";
import GooglePlay from "../assets/google_play.png";

const MobileApp = () => {
  return (
    <div data-aos="fade-up" id="services" className="container py-[150px]">
      <div className="flex items-center justify-between">
        <div className="w-[538px]">
          <h2 className="section-title">
            Download Our <span>Mobile App</span>
          </h2>
          <p className="text-[#363853] text-[18px] my-[20px]">
            It's all at your fingertips -- the restaurants you love. Find the
            right food to suit your mood, and make the first bite last. Go
            ahead, download app and get 50% discount
          </p>
          <div className="flex items-center gap-[20px] mt-[10px]">
            <a href="">
              <img src={GooglePlay} alt="Google Play" className="w-[135px]" />
            </a>
            <a href="">
              <img src={AppStore} alt="App Store" className="w-[120px]" />
            </a>
          </div>
        </div>
        <div>
          <img src={MobileAppImg} alt="mobile-app" />
        </div>
      </div>
    </div>
  );
};

export default MobileApp;
