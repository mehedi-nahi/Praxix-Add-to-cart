import React from "react";

const BodyMain = () => {
  return (
    <div className="w-full h-full px-2  font-family:'Baloo Da 2',sans-serif bg-[#f3effc] rounded-lg  ">
      <div className=" px-50 py-10">
        <div className="w-full flex justify-between items-center px-2 gap-3  gap-[44px]">
          <div className="w-[428px] h-[425px] flex items-center  bg-white shadow-sm border border-gray-100">
            <img
              src="\src\assets\Rectangle 6782.png"
              alt="Paradoxical Sajid CoverPhoto"
              className="w-full"
            />
          </div>
          <div className="flex flex-col gap-4 w-full gap-[13px] ">
            <h1 className="text-2xl font-bold text-[rgba(30, 41, 57, 1)]">
              প্যারাডক্সিক্যাল সাজিদ
            </h1>
            <div className="flex flex-col gap-2 text-sm text-[rgba(54, 65, 83, 1)]">
              <div>
                ক্যাটাগরি:{" "}
                <span className="text-[blue] font-medium hover:underline cursor-pointer">
                  ডিজিটাল পণ্য
                </span>
              </div>
              <div>
                লেখক:{" "}
                <span className="text-[blue] font-medium hover:underline cursor-pointer">
                  আরিফ আজাদ
                </span>
              </div>
            </div>
            <div className="flex items-center  gap-3 text-sm text-[#4B5563]">
              <span className="w-[65px] text-[16px]">বাই উইথ:</span>
              <div className="flex items-center bg-white border border-gray-200 rounded">
                <button
                  className="px-3 py-1 text-sm text-gray-500 rounded-sm
                   hover:bg-[#eff4fe]  cursor-pointer"
                >
                  টাকা
                </button>
                <button
                  className="px-3 py-1 bg-[#3a50c5]
                   text-white rounded-sm hover:bg-blue-300 cursor-pointer"
                >
                  কয়েন
                </button>
              </div>
              <div className="flex items-center">
                <img
                  src="/src/assets/Rectangle 6792.png"
                  alt="Coin-Img"
                  className=""
                />
                <span className="top-3">6000</span>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-[#4B5563]">
              <span className="w-[65px] text-[16px]">পরিমাণ:</span>
              <div className="flex items-center bg-white border border-gray-300 ">
                <button className="p-2 text-white bg-[#7e8ad9]  hover:bg-gray-500 cursor-pointer">
                  -
                </button>
                <span className="p-2  text-gray-800 font-bold bg-white">
                  01
                </span>
                <button className="p-2 text-white bg-[#0c28b7] hover:bg-blue-400 cursor-pointer">
                  +
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-2 w-full">
              <button className="w-full py-2.5 text-center text-sm font-medium text-[#0F2CC2] bg-[#efedfc] border border-[#0F2CC2] rounded-sm hover:bg-slate-100  cursor-pointer">
                কার্ট যোগ করুন
              </button>
              <button className="w-full py-2.5 text-center text-sm font-medium text-white bg-[#0c28b7] border border-slate-400 rounded hover:bg-blue-800  cursor-pointer">
                এখনই কিনুন
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyMain;
