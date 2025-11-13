import React, { useState, useEffect } from "react";
import "./App.css";
import CheckBox from "./components/CheckBox";
import Pages from "./components/Pages";
import Button from "./components/Button";

const App = () => {
  const [pages, setPages] = useState([
    { name: "Page 1", checked: false },
    { name: "Page 2", checked: false },
    { name: "Page 3", checked: false },
    { name: "Page 4", checked: false },
  ]);

  const allChecked = pages.every((p) => p.checked);

  const toggleAll = () => {
    const newState = !allChecked;
    setPages(pages.map((p) => ({ ...p, checked: newState })));
  };

  const togglePage = (index) => {
    const updated = [...pages];
    updated[index].checked = !updated[index].checked;
    setPages(updated);
  };

  const handleDone = () => {
    const selected = pages.filter((p) => p.checked).map((p) => p.name);
    if (selected.length === 0) {
      alert("No pages selected!");
    } else {
      // alert(`Selected pages: ${selected.join(", ")}`);
    }
  };

  return (
    <div className="w-screen h-screen flex justify-center items-center bg-white">
      <div className="w-[370px] h-[326px] rounded-[6px] bg-white shadow-lg">
        <div className="flex flex-col p-[15px]">
          {/* All page */}
          <div className="py-[8px] flex justify-between items-center">
            <h1 className="text-[14px] font-[400] text-[#1F2128]">All pages</h1>
            <CheckBox checked={allChecked} onChange={toggleAll} />
          </div>

          {/* Line */}
          <div className="w-full h-[0.7px] bg-[#CDCDCD] my-[10px]"></div>

          {/* Pages list */}
          <Pages pages={pages} onToggle={togglePage} />

          {/* Line */}
          <div className="w-full h-[0.7px] bg-[#CDCDCD] my-[10px]"></div>

          {/* button */}
          <Button
            text="Done"
            onClick={handleDone}
            disabled={pages.every((p) => !p.checked)}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
