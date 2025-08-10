import React from "react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 py-12 px-6">
        
        {/* Logo + Paragraph */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold flex items-center space-x-2 md:justify-start">
            <div className="w-6 h-6 bg-accentWhite rounded-sm"></div>
            <img src={logo} alt="Logo" className="h-8" />
          </h3>
          <p className="mt-4 text-sm text-white lg:mr-52 md:mr-5 sm:mr-0 text-left">
            Your goal is our target. Not anything in between. We use
            online marketing platforms and tools to achieve single objective –
            your business results.
          </p>
        </div>

        {/* Our Technologies */}
        <div className="text-left">
          <h4 className="font-semibold mb-2">Our Technologies</h4>
          <ul className="space-y-1 text-sm text-white">
            <li>ReactJS</li>
            <li>Gatsby</li>
            <li>NextJS</li>
            <li>NodeJS</li>
          </ul>
        </div>

        {/* Our Services */}
        <div className="text-left">
          <h4 className="font-semibold mb-2">Our Services</h4>
          <ul className="space-y-1 text-sm text-white">
            <li>Social Media Marketing</li>
            <li>Web & Mobile App Development</li>
            <li>Data & Analytics</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-accentWhite/30 py-4 text-center text-sm text-accentWhite/70 lg:mx-110 sm:mx-6">
        Privacy Policy | Terms & Conditions
      </div>
    </footer>
  );
};

export default Footer;
