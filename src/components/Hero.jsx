import React from "react";
import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative">
      <img
        src={heroImage}
        alt="Hero"
        className="w-full h-auto object-cover"
      />
      <div
        className="
          p-6
          text-white
          w-full
          lg:absolute lg:top-1/2 lg:left-10 lg:max-w-lg lg:transform lg:-translate-y-1/2
        "
        style={{
          background: "linear-gradient(to right, #4CAF50, #2196F3)",
        }}
      >
        <h1 className="text-2xl md:text-5xl font-bold mb-4">
          We Crush Your Competitors, Goals, And Sales Records - Without The B.S.
        </h1>
        <button
          className="px-5 py-2 rounded font-semibold"
          style={{
            backgroundColor: "#FF5722",
          }}
        >
          GET FREE CONSULTATION
        </button>
      </div>
    </section>
  );
};

export default Hero;
