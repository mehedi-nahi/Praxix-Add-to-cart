import React from "react";

const CartProducts = () => {
  return (
    <section className="w-full h-full px-2  font-['Baloo_Da_2',sans-serif]  bg-[#f0edfb] rounded-lg   flex">
      <div className="flex flex-col mx-[22px] my-[40px] gap-[24px] ">
        <div className="w-[745px] h-[271px] bg-white flex flex-col py-[20.5px] px-[16px]   ">
          <div className="flex justify-between ">
            <p>প্র্যাক্সিক্স একাডেমি সিগনেচার কালো টি-শার্ট</p>
            <img
              src="/src/assets/Frame 2147226561.png"
              alt="Delete&InterestButton"
              className=""
            />
          </div>
          <div className="flex ">
            <img
              src="/src/assets/Rectangle 6782 (1).png"
              alt="Delete&InterestButton"
              className=""
            />
            <div className="flex flex-col ml-[16px] mt-[12px] ">
              <div className="flex items-center  gap--3 text-sm text-[#4B5563] ">
                <span className="w-[65px] text-[16px]">বাই উইথ:</span>
                <div className="flex items-center bg-white border border-gray-200 rounded ml-[12.81px]">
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
              </div>
              <p className="text-blue-700 text-[24px] mt-[12px]">6000000</p>
              <div className="flex mt-[12px]">
                <label>রঙ নির্বাচন করুন:</label>
                <select>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                </select>
              </div>
              <div className="flex items-center gap-3 mt-[12px] text-sm text-[#4B5563]">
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
            </div>
          </div>
        </div>

        <div className="w-[745px] h-[271px] bg-white flex flex-col py-[20.5px] px-[16px]   ">
          <div className="flex justify-between ">
            <p>প্র্যাক্সিক্স একাডেমি সিগনেচার কালো টি-শার্ট</p>
            <img
              src="/src/assets/Frame 2147226561.png"
              alt="Delete&InterestButton"
              className=""
            />
          </div>
          <div className="flex ">
            <img
              src="/src/assets/Rectangle 6782 (1).png"
              alt="Delete&InterestButton"
              className=""
            />
            <div className="flex flex-col ml-[16px] mt-[12px] ">
              <div className="flex items-center  gap--3 text-sm text-[#4B5563] ">
                <span className="w-[65px] text-[16px]">বাই উইথ:</span>
                <div className="flex items-center bg-white border border-gray-200 rounded ml-[12.81px]">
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
              </div>
              <p className="text-blue-700 text-[24px] mt-[12px]">6000000</p>
              <div className="flex mt-[12px]">
                <label>রঙ নির্বাচন করুন:</label>
                <select>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                  <option value=""> মাল্টিকালার </option>
                </select>
              </div>
              <div className="flex items-center gap-3 mt-[12px] text-sm text-[#4B5563]">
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
            </div>
          </div>
        </div>
      </div>

      <div className="mx-6 my-10 bg-white w-full flex flex-col p-6 h-135.75 ">
        <div className="border-b border-gray-800 pb-4">
          <p className="font-['Baloo_Da_2'] font-medium text-[18px]">
            অর্ডারের বিস্তারিত
          </p>
        </div>
        <div className="flex justify-between py-4 ">
          <p>
            <span className="font-medium">1x</span> Unicorn Pencil .Pouch Soft
            Toy for Kids, <span className="block">Kids Favorite</span>
          </p>
          <span className="font-medium"> ৳ 600/- </span>
        </div>
        <div className="flex justify-between border-b border-gray-800 pb-4 ">
          <p>
            <span className="font-medium">1x</span> Unicorn Pencil .Pouch Soft
            Toy for Kids, <span className="block">Kids Favorite</span>
          </p>
          <span className="font-medium"> ৳ 600/- </span>
        </div>
        <div className="h-px w-full bg-slate-500"></div>
        <div className="flex justify-between py-4 font-medium">
          <p>মোট</p>
          <span> ৳ 2400/- </span>
        </div>
        <div className="flex justify-between pb-4">
          <p>Delivery Charge</p>
          <span className="font-medium"> ৳ 60/- </span>
        </div>
        <div className="flex justify-between border-b border-gray-800 pb-4">
          <p>Total VAT</p>
          <span> ৳ 60/- </span>
        </div>
        <div className="h-px w-full bg-slate-500"></div>
        <div className="flex justify-between py-4 font-medium">
          <p>মোট পরিমাণ</p>
          <span> ৳ 2400/- </span>
        </div>
        <div className="flex flex-col gap-2 mt-2 w-full">
          <button className="w-full h-12.5 py-2.5 text-center text-4 font-medium text-[#0F2CC2] bg-[#eff6ff] border border-[#0F2CC2] rounded-sm hover:bg-slate-100  cursor-pointer">
            Add Coupon Code
          </button>
          <button className="w-full h-12.5 py-2.5 text-center text-4 font-medium text-white bg-[#0c28b7] border border-slate-400 rounded hover:bg-blue-800  cursor-pointer">
            Checkout
          </button>
        </div>
      </div>
    </section>
  );
};

export default CartProducts;
