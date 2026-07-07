import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  // Smooth scroll to section
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Projects", id: "projects" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      link: "https://github.com/JAYKESH-KUMAR",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/jaykesh-kumar-553070325/",
      label: "LinkedIn",
    },
    {
      icon: <FaEnvelope />,
      link: "mailto:jaykeshkumar549@gmail.com",
      label: "Email",
    },
    {
    icon: <FaInstagram />,
    link: "https://www.instagram.com/jaykesh_tech/",
    label: "Instagram",
  },
  ];

  return (
    <footer className="text-white py-10 px-[7vw] md:px-[7vw] lg:px-[20vw] border-t border-white/10">
      <div className="container mx-auto text-center">

        {/* Name / Personal Brand */}
        <button
          type="button"
          onClick={() => handleScroll("about")}
          className="text-2xl font-bold text-purple-500 hover:text-purple-400 transition-colors duration-300"
        >
          Jaykesh Kumar
        </button>

        {/* Short Professional Tagline */}
        <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
          Computer Science and Engineering student focused on full-stack
          development, scalable web applications, and software engineering.
        </p>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 mt-6">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScroll(item.id)}
              className="text-sm sm:text-base text-gray-300 hover:text-purple-500 transition-colors duration-300"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex justify-center items-center gap-5 mt-7">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.link}
              target={item.link.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                item.link.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              aria-label={item.label}
              title={item.label}
              className="w-11 h-11 flex items-center justify-center rounded-full border border-purple-500/40 text-xl text-gray-300 hover:text-white hover:bg-[#8245ec] hover:border-[#8245ec] transition-all duration-300 transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500 mt-8">
          © {new Date().getFullYear()} Jaykesh Kumar. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;