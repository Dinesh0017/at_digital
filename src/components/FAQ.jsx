import React, { useState } from "react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "Lorem ipsum dolor sit amet consectetur. Leo at sit eu libero?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum. Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi risus sagittis tortor integer.",
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur. Tortor scelerisque integer?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum. Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi risus sagittis tortor integer.",
    },
    {
      question: "Lorem ipsum dolor sit amet consectetur. Faucibus scelerisque nunc?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Faucibus commodo suscipit id ipsum. Elementum ultrices nulla faucibus odio est sed aliquam. Sapien massa morbi risus sagittis tortor integer.",
    },
  ];

  return (
    <section className="max-w-4xl mx-auto py-16 px-6">
      <h2 className="text-center text-2xl font-bold text-primary mb-8">
        Frequently asked questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className="p-6 bg-[#faf8ff] rounded-sm"
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <h3
                  className={`font-medium ${
                    isOpen ? "text-primary" : "text-black"
                  }`}
                >
                  {faq.question}
                </h3>
                <span className="font-bold">{isOpen ? "−" : "+"}</span>
              </div>
              {isOpen && faq.answer && (
                <p className="mt-3 text-gray-400">{faq.answer}</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQ;
