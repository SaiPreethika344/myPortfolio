import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-gray-200 px-4 py-4 flex flex-col sm:flex-row justify-between items-center shadow-md sticky top-0 space-y-2 sm:space-y-0">
      <div className="text-2xl font-bold text-blue-400 cursor-pointer">
        Preethika Nellutla
      </div>
      <ul className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-base sm:text-lg">
        <li>
          <a href="#about" className="hover:text-blue-400 duration-300">
            About
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-blue-400 duration-300">
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-400 duration-300">
            Contact
          </a>
        </li>
        <li>
          <a
            href="https://linkedin.com/in/preethika-ns-649030363"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 duration-300"
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="https://github.com/SaiPreethika344"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 duration-300"
          >
            GitHub
          </a>
        </li>
      </ul>
    </nav>
  );
}
