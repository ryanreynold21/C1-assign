import React from "react";
import CheckBox from "./CheckBox";

const Pages = ({ pages, onToggle }) => {
  return (
    <div className="flex flex-col">
      {pages.map((page, index) => (
        <div
          key={index}
          className="py-[8px] flex justify-between items-center text-[14px] font-[400] text-[#1F2128]"
        >
          <span>{page.name}</span>
          <CheckBox
            checked={page.checked}
            onChange={() => onToggle(index)}
          />
        </div>
      ))}
    </div>
  );
};

export default Pages;
