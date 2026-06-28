import React from "react";

const SideNav = () => {
  return (
    <div className="border border-slate-400 h-full my-2 px-5 pt-5 max-w-60 h-full ">
      <section className="flex flex-col">
        <div className="flex justify-between">
          <p>প্রোডাক্ট ফরম্যাট</p>
          <img
            src="\src\assets\cheveron-down.png"
            alt="cheveron-down-icon"
            className=""
          />
        </div>

        <div className="mt-3 pl-3 mb-3.5">
          <div className="flex items-center mb-4">
            <input type="checkbox" className="w-4 h-4 border  rounded-xs  " />
            <label className=" ms-2 text-sm font-medium ">ডিজিটাল</label>
          </div>

          <div className="flex items-center">
            <input type="checkbox" className="w-4 h-4 border rounded-xs" />
            <label className="ms-2 text-sm font-medium ">ফিজিক্যাল</label>
          </div>
        </div>

        <div className="h-px w-full bg-slate-500 mb-6 "></div>
      </section>

      <section className="space-y-3">
        {Array(3)
        .fill(null)
        .map((_,index) => (
            <div>
                    <div className="flex justify-between mb-3.5">
          <p className="font-medium text-[16px]">বিষয়ভিত্তিক</p>
          <img
            src="\src\assets\cheveron-down.png"
            alt="cheveron-down-icon"
            className=""
          />
        </div>

        <div className=" pl-3.5">
          {Array(6)
            .fill(null)
            .map((_, index) => (
              <div className="flex items-center mb-4 ">
                <input
                  type="checkbox"
                  className="w-4 h-4 border rounded-xs"
                ></input>
                <label className="ms-2 text-sm font-medium">ইংরেজি</label>
              </div>
            ))}
          <p className="font-regular text-[16px] mt-4 text-blue-500">
            আরও দেখুন
          </p>
        </div>
        <div className="h-px w-full bg-slate-500 mb-6 mt-6 "></div>
        </div>
        )

        )}
      </section>
    </div>
  );
};

export default SideNav;
