import React from 'react'


const NavBar = () => {
  return (
    <section className="mx-20 sticky top-0 bg-transparent">
<div className="flex items-center justify-start w-[437px] h-[56px] p-4
 bg-white rounded-sm m-">
  <div className="flex items-center gap-2">

    <button className="px-4 py-2 text-sm font-medium text-white
     bg-[#0F2CC2] rounded-sm hover:cursor-pointer">
      প্রোডাক্ট শপ
    </button>

    <button className="px-4 py-2 text-sm font-medium text-[#7D88AC]
     bg-[#F1F4FA] rounded-sm hover:cursor-pointer">
      মাই কার্ট
    </button>

    <button className="px-4 py-2 text-sm font-medium text-[#7D88AC]
     bg-[#F1F4FA] rounded-sm hover:cursor-pointer">
      ফেভারিট
    </button>

    <button className="px-4 py-2 text-sm font-medium text-[#7D88AC]
    Name bg-[#F1F4FA] rounded-sm hover:cursor-pointer">
      ইনভেন্টরি
    </button>
  </div>
</div>

    </section>
  )
}

export default NavBar