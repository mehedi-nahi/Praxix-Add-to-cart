import React from "react";

const OrderDetails = () => {
  return (
    <div className="bg-[#fcf3fa]">
      <div className="h-full w-full  p-5 ">
        <div className="grid grid-cols-5 gap-5 ">
          <section className="col-span-4 flex flex-col h-full  bg-white p-6 rounded-xl shadow-sm ">
            <p>
              Order ID: <span className="text-blue-500">PA0099881 </span>
            </p>
            <div className="h-px w-full bg-slate-500 mt-6 mb-6"></div>
            <div className="flex gap-[19px]">
              <div className="bg-white border border-blue-600 rounded-lg py-3 pl-3 flex items-center gap-1 flex-1 max-w-55.5">
                <div className="">
                  <img
                    src="\src\assets\Frame 2147226597.png"
                    alt="Delete&InterestButton"
                    className=""
                  />
                </div>
                <div className="">
                  <p className="text-sm font-medium text-slate-800">
                    অর্ডার নিশ্চিত
                  </p>
                  <p className="text-[12px] text-slate-500">
                    অর্ডারটি গ্রহণ করা হয়েছে।
                  </p>
                </div>
              </div>

              <div className="bg-white border border-blue-600 rounded-lg py-3 pl-3 flex items-center gap-1 flex-1 max-w-55.5">
                <div className="">
                  <img
                    src="\src\assets\Frame 2147226597.png"
                    alt="Delete&InterestButton"
                    className=""
                  />
                </div>
                <div className="">
                  <p className="text-sm font-medium text-slate-800">
                    অর্ডার তৈরি
                  </p>
                  <p className="text-[12px] text-slate-500">
                    অর্ডারটি প্রস্তুত করা হচ্ছে।
                  </p>
                </div>
              </div>

              <div className="bg-white border border-blue-600 rounded-lg py-3 pl-3 flex items-center gap-1 flex-1 max-w-55.5">
                <div className="">
                  <img
                    src="\src\assets\Frame 2147226597.png"
                    alt="Delete&InterestButton"
                    className=""
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-medium text-blue-800">প্যাকেজিং</p>
                  <p className="text-[12px] text-slate-500">
                    প্যাকেট করা হচ্ছে
                  </p>
                </div>
              </div>
              <div className=" border border-slate-200 rounded-lg py-3 pl-3 flex items-center gap-1 flex-1 max-w-55.5">
                <div className="">
                  <img
                    src="\src\assets\Frame 2147226597 (1).png"
                    alt="Delete&InterestButton"
                    className=""
                  />
                </div>
                <div className="">
                  <p className="text-sm font-medium text-slate-800">
                    পাঠানো হয়েছে
                  </p>
                  <p className="text-[12px] text-slate-500">
                    কুরিয়ারে পাঠানো হয়েছে
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg py-3 pl-3 flex items-center gap-1 flex-1 max-w-55.5">
                <div className="">
                  <img
                    src="\src\assets\Frame 2147226597 (1).png"
                    alt="Delete&InterestButton"
                    className=""
                  />
                </div>
                <div className="">
                  <p className="text-sm font-medium text-slate-800">সম্পন্ন</p>
                  <p className="text-[12px] text-slate-500">
                    ডেলিভারি সম্পন্ন হয়েছে
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 mb-6 text-lg font-medium">
              <p>অর্ডার আইটেম</p>
            </div>

            <div className="space-y-3">
              {Array(3)
                .fill(null)
                .map((_, index) => (
                  <div className="bg-white border border-slate-100  rounded-xl p-4 flex gap-4 w-full max-w-[1186px] h-[178px]">
                    <div className="w-[148px] h-[146px] bg-slate-100 rounded-lg">
                      <img
                        src="/src\assets\Frame 2147226496.png"
                        alt="Delete&InterestButton"
                        className=""
                      />
                    </div>
                    <div className="">
                      <div>
                        <h3 className="text-lg  font-medium text-slate-800">
                          Vintage Memo Pad 4x4 inch
                        </h3>
                        <p className="text-sm text-slate-400 mt-[11px]">
                          আইকনিক গ্রাফিক্স একাডেমী লোগো ও স্টাইলিশ নীল ডিজাইনে
                          তৈরি প্রিমিয়াম ব্ল্যাক টি-শার্ট
                        </p>
                      </div>
                      <div className="flex items-center gap-x-2 mt-[11px] mb-[11px]">
                        <span className="font-sm text-[rgba(74, 85, 101, 1)]">
                          Quantity: 02
                        </span>
                        <span className="gap-1.5 px-3 rounded-full bg-purple-50 text-purple-700 font-medium border border-purple-100">
                          <span className="w-2 rounded-full bg-purple-600"></span>{" "}
                          মাল্টিকালার
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <img
                          src="\src\assets\image 228.png"
                          alt="Coin-icon"
                          className=""
                        />
                        <span className="font-medium text-[#1447e6] text-xl ">
                          <p className=""></p> 6000000
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          <section className="w-full h-full col-span-1 bg-white p-6 rounded-xl shadow-sm">
            <div className=" flex flex-col  ">
              <div>
                <p className="font-medium text-xl ">অর্ডারের অবস্থা</p>
              </div>

              <div className="h-px w-full bg-slate-500 mt-6 mb-6 "></div>

              <div className=" mb-1 flex relative ">
                <div className="w-px  bg-slate-500 z-0 absolute top-[26px] left-[21px] h-[70vh]"></div>
                <div className="flex z-1 absolute top-2 left-2 gap-3">
                  <div>
                    <img
                      src="\src\assets\cil-check-circle.png"
                      alt="checked-icon"
                    />
                  </div>
                  <div className="flex flex-col ">
                    <p className="text-4 font-regular">অর্ডার তৈরি </p>
                    <p className="text-slate-500 font-regular text-4">
                      তারিখ: ০২/০৩/২৬ ০১:৩০:৩৩ PM
                    </p>
                  </div>
                </div>
                <div className="flex z-1 absolute top-30 left-2 gap-3">
                  <div>
                    <img
                      src="\src\assets\cil-check-circle.png"
                      alt="checked-icon"
                    />
                  </div>
                  <div className="flex flex-col ">
                    <p className="text-4 font-regular">অর্ডার নিশ্চিত </p>
                    <p className="text-slate-500 text-3">
                      তারিখ: ০২/০৩/২৬ ০১:৩০:৩৩ PM
                    </p>
                  </div>
                </div>

                                <div className="flex z-1 absolute top-60 left-2 gap-3">
                  <div>
                    <img
                      src="\src\assets\cil-check-circle (1).png"
                      alt="unchecked-icon"
                    />
                  </div>
                  <div className="flex flex-col ">
                    <p className="text-4 font-regular">প্যাকেজিং </p>

                  </div>
                </div> 

                                <div className="flex z-1 absolute top-90 left-2 gap-3">
                  <div>
                    <img
                      src="\src\assets\cil-check-circle (1).png"
                      alt="unchecked-icon"
                    />
                  </div>
                  <div className="flex flex-col ">
                    <p className="text-4 font-regular">কুরিয়ারে পাঠানোর অপেক্ষায় </p>

                  </div>
                </div> 


                                <div className="flex z-1 absolute top-120 left-2 gap-3">
                  <div>
                    <img
                      src="\src\assets\cil-check-circle (1).png"
                      alt="unchecked-icon"
                    />
                  </div>
                  <div className="flex flex-col ">
                    <p className="text-4 font-regular">কুরিয়ারে আছে</p>

                  </div>
                </div>


                                                <div className="flex z-1 absolute top-150 left-2 gap-3">
                  <div>
                    <img
                      src="\src\assets\cil-check-circle (1).png"
                      alt="unchecked-icon"
                    />
                  </div>
                  <div className="flex flex-col ">
                    <p className="text-4 font-regular">ডেলিভারি সম্পন্ন </p>

                  </div>
                </div>

              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
