import { ChevronRight } from 'lucide-react'
import React, { useState } from 'react'

const FAQ = ({faq}) => {
    const [openIndex, setOpenIndex] = useState(-1);
    return (
        <div>
            <div className="w-full py-10 md:px-20 px-5">
                <h2 className="text-3xl font-bold text-blue-900">{faq.head}</h2>
                <p className="text-gray-600 mt-2 text-left">{faq.description}</p>

                <div className="mt-6 space-y-4">
                    {faq?.faqs?.map((faq, index) => (
                        <div key={index} className="border-b border-gray-300">
                            <button
                                className="w-full text-left py-3 text-lg font-semibold flex justify-between items-center"
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            >
                                {faq.question}
                                <span
                                    className={`text-gray-500 transition-transform duration-300 hover:rotate-180 ${openIndex === index ? "rotate-270" : "rotate-90"}`}
                                    >
                                    <ChevronRight />
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
                            >
                                <p className="text-gray-700 pb-4">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FAQ