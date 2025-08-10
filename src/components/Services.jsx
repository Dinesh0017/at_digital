import React from "react";

const Service = ({ image, title, description, imagePosition = "left" }) => {
  // Decide the flex direction class here:
  const mdFlexDirectionClass =
    imagePosition === "right" ? "md:flex-row-reverse" : "md:flex-row";

  return (
    <div
      className={`max-w-5xl mx-auto py-12 px-6 flex flex-col ${mdFlexDirectionClass} items-center md:items-start justify-between`}
    >
      <img
        src={image}
        alt={title}
        className="w-56 h-56 rounded-full mb-6 md:mb-0 md:w-80 md:h-80"
      />
      <div className="flex flex-col items-center mt-14 text-center md:items-start md:text-left md:ml-8 max-w-md">
        <h2 className="text-xl font-bold text-primary">{title}</h2>
        <p className="mt-2 text-textDark">{description}</p>
        <button className="mt-4 bg-secondary text-white px-4 py-2 rounded text-sm">
          LEARN MORE
        </button>
      </div>
    </div>
  );
};

export default Service;
