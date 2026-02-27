import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed w-full bg-gray-900 shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-xl font-bold text-indigo-400">
          Nitin.dev
        </h1>

        <ul className="flex gap-6 text-gray-300">
          <li><a href="#about" className="hover:text-indigo-400">About</a></li>
          <li><a href="#skills" className="hover:text-indigo-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-indigo-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-indigo-400">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;