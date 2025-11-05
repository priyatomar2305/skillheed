import React, { useState } from "react";

const Institute_faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What are the dimensions and weight of the Yogaline Mat?",
      answer:
        "The mat measures 1850mm x 680mm x 4mm and weighs 2.4 kg. We wanted to create a mat that gives you enough space to freestyle your flow, without being so heavy that you can’t carry it to your favourite class.",
    },
    {
      question:
        "I am taller/shorter than the average person. Will BodyAlign work for me?",
      answer:
        "Yes! The BodyAlign design is suitable for a wide range of heights, ensuring optimal comfort and alignment for everyone.",
    },
    {
      question: "What is the Yogaline Mat made from?",
      answer:
        "The Yogaline Mat is made from eco-friendly, non-toxic materials that are safe for you and the environment.",
    },
    {
      question: "Is the Yogaline Mat slippery?",
      answer:
        "No, the Yogaline Mat has a textured surface to provide excellent grip and stability during your practice.",
    },
    {
      question: "Does the Yogaline Mat contain latex?",
      answer:
        "No, the Yogaline Mat is latex-free, making it a great choice for those with latex allergies.",
    },
  ];

  return (
    <div className="mt-10 pt-5 px-6 w-full h-max md:h-[95vh] mb-5 md:mb-1">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">FAQ</h1>
        <p className="text-gray-600 mt-2">
          Quality is at the heart of everything we do, whether it’s about the
          eco-friendly materials we are using or the service we provide.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="w-[100%] h-[60%]">
          <img
            src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1737364100/question_iphuqe.png"
            alt="Yoga"
            className="w-full h-full rounded-lg object-contain shadow-md"
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Product Information</h3>
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-300 py-3">
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleAccordion(index)}
              >
                <span className="text-lg font-medium">{item.question}</span>
                <span className="text-xl font-bold">
                  {openIndex === index ? "−" : "+"}
                </span>
              </div>
              {openIndex === index && (
                <div className="mt-2 text-gray-600">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Institute_faq;