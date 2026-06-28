import React from "react";

const CartDetails = () => {
  return (
    <div className="flex w-full h-full p-10  font-['Baloo_Da_2',sans-serif] bg-[#f0edfb] rounded-lg gap-[24px]">
      <section className=" flex flex-col w-186.25 p-4 rounded-2xl ml-5 bg-white  ">
        <div>
          <p className="font-bold py-4">ডেলিভারি ঠিকানা</p>
        </div>
        <div className="h-px w-full bg-[#EAEFF5]"></div>
        <div className="grid grid-cols-2 mt-4 gap-x-4 gap-y-5 font-['Baloo_Da_2']">
          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#344054]">
              নাম <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Md. Mehedi Alam Nahi"
              className="h-[44px] w-full rounded-md border border-[#4B5563] px-3 text-[14px] outline-none placeholder:text-[#98A2B3]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#0e0f0f]">
              ফোন নম্বর <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="+8801705-553642"
              className="h-11 w-full rounded-md border border-[#4B5563] px-3 text-[14px]  placeholder:text-[#98A2B3]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 mt-4 gap-x-4 gap-y-5 font-['Baloo_Da_2']">
          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#344054]">
              ফ্ল্যাট নং / তলা <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="9th"
              className="h-[44px] w-full rounded-md border border-[#4B5563] px-3 text-[14px] outline-none placeholder:text-[#98A2B3]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#0e0f0f]">
              বাড়ি নং ও নাম <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Jannat Bagan"
              className="h-[44px] w-full rounded-md border border-[#4B5563] px-3 text-[14px]  placeholder:text-[#98A2B3]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 mt-4 gap-x-4 gap-y-5 font-['Baloo_Da_2']">
          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#344054]">
              জেলা <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Dhaka"
              className="h-[44px] w-full rounded-md border border-[#4B5563] px-3 text-[14px] outline-none placeholder:text-[#98A2B3]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#0e0f0f]">
              থানা <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Shahbagh"
              className="h-[44px] w-full rounded-md border border-[#4B5563] px-3 text-[14px]  placeholder:text-[#98A2B3]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 mt-4 gap-x-4 gap-y-5 font-['Baloo_Da_2']">
          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#344054]">
              পোস্ট কোড <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="1207"
              className="h-[44px] w-full rounded-md border border-[#4B5563] px-3 text-[14px] outline-none placeholder:text-[#98A2B3]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] font-medium text-[#0e0f0f]">
              বিকল্প মোবাইল নম্বর <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="+8801705-553642"
              className="h-11 w-full rounded-md border border-[#4B5563] px-3 text-[14px]  placeholder:text-[#98A2B3]"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-[14px] font-medium text-[#0e0f0f] ">
            রাস্তার ঠিকানা (রোড নং, এলাকা, ইউনিয়ন)
          </label>
          <input
            type="text"
            placeholder="387/B Jafrabadh, Ittadir Mor, Mohammadpur, Dhaka-1207"
            className="text-start h-22 w-full rounded-md border border-[#4B5563] px-3 text-[14px]   placeholder:text-[#98A2B3]"
          />
        </div>
      </section>
      <section className="flex flex-col w-206.75 mr-5">
        <div className="my-6 rounded-xl bg-white w-full flex flex-col p-6 h-135.75 ">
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
            <button className="w-full h-12.5 py-2.5 text-center text-4 font-medium text-white bg-[#0c28b7] border border-slate-400 rounded hover:bg-indigo-700  cursor-pointer">
              Checkout
            </button>
          </div>
        </div>

        <div className="bg-white mt-6  p-6">
          <div className="font-medium text-[20px] pb-3 border-b border-slate-400">
            পেমেন্ট পদ্ধতি
          </div>

          <div className="flex items-center  gap--3 text-sm mt-3 text-[#4B5563] ">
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
          <div className="bg-[#dcfce7] mt-3">
            <input
              type="text"
              placeholder="60000000"
              className="h-11 w-full mt- rounded-md border border-[#4B5563] px-3 text-[14px]  placeholder:text-[#98A2B3]"
            />
          </div>
          <button className="bg-[#1447e6] w-full h-12 text-white mt-3 hover:cursor-pointer hover:bg-indigo-700" >Place Order</button>
        </div>
      </section>
    </div>
  );
};

export default CartDetails;
