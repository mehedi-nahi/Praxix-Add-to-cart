import React from "react";

const ContentMain = () => {
  return (
    <div className="w-[1356px] h-full mx-auto mt-8 rounded-lg p-3 flex flex-col border font-['Baloo_Da_2',sans-serif]  border-[#EAEFF5] ">
      <section className="bg-[#ffffff] border  border-[#EAEFF5] w-[257px] h-[56px] rounded-md mx-[22px] my-[20px]">
        <div className="flex items-center py-0.5 px-2 mt-2 w-full ">
          <button className="px-3.5 py-2 text-sm font-medium bg-[#0c28b7] text-white rounded-md  cursor-pointer">
            পণ্যের বিবরণ
          </button>
          <button className="px-3.5 py-2 text-sm text-[#7D88AC] bg-[#eff6ff] hover:bg-indigo-100 rounded-md  cursor-pointer">
            রিভিউ এন্ড রেটিং
          </button>
        </div>
      </section>
      <section className="flex flex-col">
        <div className="w-full  pb-[22px] px-[22px]  text-gray-800 ">
          <p className="text-base  text-gray-700">
            <span className="font-bold">
              'প্যারাডক্সিক্যাল সাজিদ' বইয়ের ফ্ল্যাপের লেখা
            </span>{" "}
            কথা বিশ্বাস ও বিশ্বাসের কথা শক্ত করে বলা যায়? বিশ্বাসী প্রাণের সুর
            কতটা অনুপম হতে পারে? বিশ্বাসকে যুক্তির দাড়িপাল্লায় মাপা কি খুব সহজ?
            অবিশ্বাসীকে কতটা নরম সুরে বিশ্বাসের শীতল পরশ দেওয়া যায়? যুক্তি দিয়ে
            মুক্তি নাকি বিশ্বাসেই মুক্তির পথ—এসবের উত্তর খোঁজা হয়েছে এই বইয়ে।
          </p>
        </div>
        <div className="flex flex-col space-y-1.5  mx-[22px]">
          <h3 className="text-base font-bold text-gray-900 mb-">
            'প্যারাডক্সিক্যাল সাজিদ' বইয়ের সূচিপত্র
          </h3>
          <ul className="space-y-1 text-sm text-gray-700 list-disc pl-5">
            <li>একজন অবিশ্বাসীর বিশ্বাস / ১১</li>
            <li>ডারউইনবাদের তত্ত্ব কি এখানে বিতর্কিত? / ২৭</li>
            <li>মানুষ খারাপ কাজের দায় নেয় না কেন? / ৩৮</li>
            <li>শূন্যস্থান থেকে স্রষ্টার দূরত্ব / ৫২</li>
            <li>তাদের অন্তরে আল্লাহ মোহর মেরে দেন—সত্যিই কি তাই? / ৬০</li>
            <li>মুশরিকদের যেখানেই পাও, হত্যা করো / ৪৭</li>
            <li>স্রষ্টাকে কে সৃষ্টি করলো? / ৫৩</li>
            <li>একটি সাম্প্রদায়িক আয়াত এবং... / ৬৬</li>
            <li>কোরআন কি সূর্যকে পানির নিচে ডুবে যাওয়ার কথা বলে? / ৬৬</li>
            <li>
              মুসলমানদের কোরবানি ঈদ এবং একজন মাতব্বরের অযাচিত মাতব্বরি / ৭৩
            </li>
            <li>কোরআন কি মুহাম্মদ (সাঃ) এর বানানো গ্রন্থ? / ৮২</li>
            <li>রিলেটিভিটির গল্প / ৯০</li>
            <li>A Letter to David-Jesus wasn't myth and he existed... / ৯৯</li>
            <li>কোরআন, আকাশ, ছাদ এবং একজন ব্যক্তির মিথ্যাচার / ১০৯ </li>
            <li>
              আয়েশা (রা.) ও মুহাম্মদ (সাঃ) এর বিয়ে এবং কথিত নাস্তিকদের কানাঘুষা
              / ১১৫
            </li>
            <li>কোরআন কি মুহাম্মদ (সাঃ) এর নিজের কথা? / ১২৪</li>
            <li>আল্লাহ যদি দয়ালুই হন তাহলে জাহান্নাম কেন? / ১৩০</li>
            <li>কোরআন মতে পৃথিবী কি সমতল না গোলাকার? / ১৩৬</li>
            <li>একটি ডিএনএ’র জবানবন্দি / ১৪৫</li>
            <li>কোরআনে বিজ্ঞান—কাকতালীয় না বাস্তবতা? / ১৫৫</li>
            <li>
              আল্লাহ কি এমন কিছু বানাতে পারবেন, যেটা তিনি নিজেই তুলতে পারবেন না?
              / ১৬২
            </li>
            <li>ভেজালবাজির সাতকাহন / ১৭০</li>
          </ul>
        </div>
        <div className="pb-[22px] px-[22px] mt-[20px]">
          <h3 className="text-base font-bold text-gray-900 mb-">
            'প্যারাডক্সিক্যাল সাজিদ’ বইয়ের প্রকাশকের কথা
          </h3>
          <p className="text-sm text-gray-700">
            সভ্যতার শুরু থেকেই সত্য ও মিথ্যার ধারাবাহিক লড়াই চলছে। মানবতার
            সমাধান হিসেবে ইসলাম বরাবরই জাহেলিয়াতের ধারক-বাহকদের অপপ্রচার ও
            বিদ্বেষ মোকাবেলা করে আসছে। আধুনিক সভ্যতার এই সময়েও সেই ধারা অব্যাহত
            আছে। সোশ্যাল মিডিয়ার ক্রমবর্ধমান পরিসর সন্দেহের বীজ বপন করছে—সন্দেহ
            থেকে সংশয়, সংশয় থেকে অবিশ্বাস। এভাবে এক অবিশ্বাসী প্রজন্মের
            গোঁড়াপত্তন হচ্ছে কিবোর্ডে।
          </p>
        </div>
      </section>

      <div className="w-full h-full border-b border-b-[#EAEFF5]  flex flex-col">
        <section className="bg-[#ffffff] border  border-[#EAEFF5] w-[257px] h-[56px]  rounded-md mx-[22px] my-[20px]">
          <div className="flex items-center py-0.5 px-2 mt-2 w-full ">
            <button className="px-3.5 py-2 text-sm font-medium bg-[#0c28b7] text-white rounded-md  cursor-pointer">
              পণ্যের বিবরণ
            </button>
            <button className="px-3.5 py-2 text-sm text-[#7D88AC] bg-[#eff6ff] hover:bg-indigo-100 rounded-md  cursor-pointer">
              রিভিউ এন্ড রেটিং
            </button>
          </div>
        </section>
        <div className="flex flex-col">
          <section className=" mx-[22px] my-[20px] flex justify-between">
            <div>
              <h1 className="text-[54.36px]"> 4.8 </h1>
              <img
                src="\src\assets\Frame 2147227100.png"
                alt="Ratings Photo"
                className="w-[183.96] h-[30px]"
              />
              <p className="text-[#6A7282] text-[16px] mt-[9px] ">
                ১০৯ রেটিংস এন্ড ৮৯ রেভিউস
              </p>
            </div>
            <div>
              <img
                src="\src\assets\Frame 2147227099.png"
                alt=""
                className="w-[544px] h-[167.69px]"
              />
            </div>
          </section>
          <div className="flex flex-col">
            <div className="flex gap-[10px] mx-[22px] my-[20px]  ">
              <img
                src="\src\assets\Ellipse 4.png"
                alt="DP"
                className="h-[54px] w-[54px]"
              />

              <div className="">
                <p>Md. Mehedi Alam Nahi</p>
                <img
                  src="/src/assets/Frame 2147227100.png"
                  alt="Ratings"
                  className="w-[158px] h-[24px] mt-[2px]"
                />
              </div>
            </div>
            <p className="mx-[22px] ">
              বাংলাদেশে এমন মানুষ খুঁজে পাওয়া কঠিন যে আসলে তার নিজের ব্যবসায়ীক
              ১৫ বছরের জ্ঞানকে একত্রিত করে একটি বিজনেস বই লিখেছে। লেখক কোচ
              কাঞ্চন এমন ভাবে বইটি লিখেছে যা পড়ে আপনার মনে হবে A Business Book
              Author Who Is Actually Building Businesses. এই বইটিতে তরুণ
              উদ্যোক্তারা অল্প পুজিতে বিজনেসের উপায় থেকে শুরু করে ইউনিক বিজনেস
              আইডিয়া, বিজনেস ইনোভেশন, মার্কেটিং এর কৌশল ও এর বিশ্লেষণ,
              বিজনেসে... Read More
            </p>
            <div className="h-[1px] w-full mt-[20px] bg-[#EAEFF5]"></div>
            <p className="mx-[22px] mt-[20px] mb-[18.24px] ">
              বাংলাদেশে এমন মানুষ খুঁজে পাওয়া কঠিন যে আসলে তার নিজের ব্যবসায়ীক
              ১৫ বছরের জ্ঞানকে একত্রিত করে একটি বিজনেস বই লিখেছে। লেখক কোচ
              কাঞ্চন এমন ভাবে বইটি লিখেছে যা পড়ে আপনার মনে হবে A Business Book
              Author Who Is Actually Building Businesses. এই বইটিতে তরুণ
              উদ্যোক্তারা অল্প পুজিতে বিজনেসের উপায় থেকে শুরু করে ইউনিক বিজনেস
              আইডিয়া, বিজনেস ইনোভেশন, মার্কেটিং এর কৌশল ও এর বিশ্লেষণ,
              বিজনেসে... Read More
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentMain;
