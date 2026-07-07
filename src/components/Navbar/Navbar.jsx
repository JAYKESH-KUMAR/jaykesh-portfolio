import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Detect active section while scrolling
  useEffect(() => {
    const handleActiveSection = () => {
      const scrollPosition = window.scrollY + 180;

      for (const item of menuItems) {
        const section = document.getElementById(item.id);

        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
          ) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    handleActiveSection();

    window.addEventListener("scroll", handleActiveSection);

    return () => {
      window.removeEventListener("scroll", handleActiveSection);
    };
  }, []);

  // Smooth scroll to selected section
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled
          ? "bg-[#050414]/80 backdrop-blur-md shadow-lg border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="text-white py-5 flex justify-between items-center">

        {/* Personal Logo */}
        <button
          type="button"
          onClick={() => handleMenuItemClick("about")}
          className="text-lg sm:text-xl font-semibold cursor-pointer transition-transform duration-300 hover:scale-105"
          aria-label="Go to About section"
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Jaykesh</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Kumar</span>
          <span className="text-[#8245ec]">&gt;</span>
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-6 lg:space-x-8 text-gray-300">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleMenuItemClick(item.id)}
                className={`text-sm lg:text-base transition-colors duration-300 hover:text-[#8245ec] ${
                  activeSection === item.id
                    ? "text-[#8245ec]"
                    : "text-gray-300"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop Social Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="https://github.com/JAYKESH-KUMAR"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="text-gray-300 hover:text-[#8245ec] transition-all duration-300 hover:scale-110"
          >
            <FaGithub size={23} />
          </a>

          <a
            href="https://www.linkedin.com/in/jaykesh-kumar-553070325/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="text-gray-300 hover:text-[#8245ec] transition-all duration-300 hover:scale-110"
          >
            <FaLinkedin size={23} />
          </a>

          <a
            href="https://www.instagram.com/jaykesh_tech/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="text-gray-300 hover:text-[#8245ec] transition-all duration-300 hover:scale-110"
          >
            <FaInstagram size={23} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-[#8245ec]"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <FiX className="text-3xl" />
          ) : (
            <FiMenu className="text-3xl" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="absolute top-[72px] left-1/2 transform -translate-x-1/2 w-[86%] bg-[#050414]/95 backdrop-blur-lg z-50 rounded-xl shadow-2xl border border-white/10 md:hidden">
          <div className="flex flex-col items-center py-6">

            {/* Mobile Menu Links */}
            <ul className="flex flex-col items-center space-y-4 text-gray-300">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleMenuItemClick(item.id)}
                    className={`text-base transition-colors duration-300 hover:text-[#8245ec] ${
                      activeSection === item.id
                        ? "text-[#8245ec]"
                        : "text-gray-300"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Mobile Social Icons */}
            <div className="flex items-center space-x-5 mt-6 pt-5 border-t border-white/10">
              <a
                href="https://github.com/JAYKESH-KUMAR"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="text-gray-300 hover:text-[#8245ec] transition-all duration-300 hover:scale-110"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/jaykesh-kumar-553070325/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="text-gray-300 hover:text-[#8245ec] transition-all duration-300 hover:scale-110"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="https://www.instagram.com/jaykesh_tech/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="text-gray-300 hover:text-[#8245ec] transition-all duration-300 hover:scale-110"
              >
                <FaInstagram size={24} />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;