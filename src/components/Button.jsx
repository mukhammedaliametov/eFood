import React from "react";

const Button = (props) => {
  return (
    <button className="bg-[#FF7A50] shadow-xl text-white py-[12px] px-[23px] rounded-[5px] cursor-pointer opacity-80 hover:opacity-100">
      {props.name}
    </button>
  );
};

export default Button;
