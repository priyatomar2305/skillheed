import React from "react";

const Contact_us = () => {
  return (
    <div className="max-w-full mx-auto px-6 py-10">
      <div className="bg-gray-50 shadow-md rounded-lg p-8">
        {/* Contact Title */}
        <section className="text-center mb-10">
          <span className="text-lg text-gray-600 uppercase tracking-wide">
            Contact Us
          </span>
          <div className="w-18 h-1 bg-sky-500 mx-auto my-2"></div>
          <h1 className="text-3xl font-bold text-gray-800">Drop Us a Mail</h1>
        </section>

        {/* Contact Info & Form */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Map Section */}
          <div className="w-full h-140 rounded-lg border-5 p-1 overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d223982.1981735244!2d76.85142517089844!3d28.697966091480815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03ee181a8db3%3A0xe265de5ad208f500!2sDUCAT%20-%20Pitampura!5e0!3m2!1sen!2sin!4v1729761204517!5m2!1sen!2sin"
              className="w-full h-full"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Contact Form & Details */}
          <div>
            {/* Contact Details */}
            <div className="mb-5">
              <p className="text-gray-700">45 BC, a Latin professor at Hampden-Sydney College in Virginia</p>
              <p className="text-gray-700"><span className="font-semibold">Phone:</span> +91 976885083</p>
              <p className="text-gray-700"><span className="font-semibold">Email:</span> vivek.mengu016@gmail.com</p>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-6 shadow-md rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Want to Know More? Drop Us a Mail
              </h3>
              <form>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="border border-gray-300 p-3 rounded-lg w-full focus:ring focus:ring-blue-200"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="border border-gray-300 p-3 rounded-lg w-full focus:ring focus:ring-blue-200"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <input
                    type="email"
                    placeholder="Email"
                    className="border border-gray-300 p-3 rounded-lg w-full focus:ring focus:ring-blue-200"
                  />
                  <input
                    type="text"
                    placeholder="Contact Number"
                    className="border border-gray-300 p-3 rounded-lg w-full focus:ring focus:ring-blue-200"
                  />
                </div>

                <div className="mt-4">
                  <textarea
                    cols="30"
                    rows="5"
                    placeholder="Your message here..."
                    className="border border-gray-300 p-3 rounded-lg w-full max-h-[180px] focus:ring focus:ring-blue-200"
                  ></textarea>
                </div>

                <div className="mt-4">
                  <button
                    type="submit"
                    className="bg-blue-500 text-white py-2 px-6 rounded-lg hover:bg-blue-600 transition-all"
                  >
                    Send
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact_us;
