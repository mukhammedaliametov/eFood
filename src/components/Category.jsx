import React, { useState } from "react";
import { categoryData } from "../CategoryData";

const Category = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div data-aos="fade-up" className="w-[1156px] mx-auto pt-[50px]">
      <h2 className="text-center section-title">
        Our popular <span>Category</span>{" "}
      </h2>
      <div className="flex items-center justify-between mt-[40px] gap-[16px] mb-[20px]">
        {categoryData.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`flex items-center justify-center text-[#363853] text-[18px] gap-[10px] rounded-[10px] py-[18px] px-[30px] cursor-pointer hover:bg-[#FF7A50] hover:text-white bg-white w-[230px]
                ${selectedIndex === index ? "bg-[#FF7A50]" : "bg-white"}`}
            >
              {IconComponent && <IconComponent />}
              <p className="font-light">{item.type}</p>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-[15px]">
        {categoryData[selectedIndex].items.map((item, index) => {
          return (
            <div key={index} className="w-[230px] bg-white rounded-[10px] pb-[20px] flex justify-center items-center flex-col">
              <img src={item.img} alt="burger1" />
              <p className="text-[15px] text-[#363853]">{item.name}</p>
              <p className="text-[15px] text-[#363853] font-semibold my-[5px]">{item.price}</p>
              <button className="text-[15px] py-[5px] px-[10px] bg-[#FF7A50] cursor-pointer text-white rounded-[2px]">Add to Cart</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Category;
