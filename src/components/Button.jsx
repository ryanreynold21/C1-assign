import React from "react";

const Button = ({ text, onClick, disabled }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full py-[10px] flex justify-center items-center rounded-[4px] mt-3 text-[14px] font-medium transition-all
        ${
          disabled
            ? "bg-[#FFD84D] text-[#9E9E9E] cursor-not-allowed"
            : "bg-[#FFCE22] hover:bg-[#FFD84D] text-[#1F2128]"
        }`}
    >
      {text}
    </button>
  );
};

export default Button;
