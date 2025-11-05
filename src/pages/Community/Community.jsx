import React from "react";

export default function Community() {
  return (
    <div className="flex  justify-center items-center bg-gradient-to-r from-sky-600 to-cyan-50 h-[calc(100dvh-4.8rem)]">
      <div className=" h-full w-full item-center justify-center flex flex-col text-white p-[3rem]">
        <h3 className="text-3xl font-[600]">Up Comming - Community</h3>
        <h2 className="text-2xl font-[500] mt-4">A New Social Experience is on the Horizon!</h2>
        <p className="text-lg font-[500] mt-4">A brand-new way to connect is coming soon! We’re crafting a space where communities thrive and voices are heard. Be part of the revolution—stay tuned for something amazing!</p>
      </div>
      <div className=" h-full w-full item-center justify-center flex overflow-hidden p-[3rem]">
        <div className="bg-white h-full w-full rounded-lg shadow-lg  ">
        <img src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1741438211/Untitled_design_2_bw6czf.png" alt="" className="w-full h-full object-contain shadow-lg round-lg" />
        </div>
      </div>
    </div>
  );
}
