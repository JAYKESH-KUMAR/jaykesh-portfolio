import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          EXPERIENCE
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold max-w-3xl mx-auto leading-relaxed">
          My practical experience spans full-stack development and community
          engagement, helping me strengthen both technical and collaborative
          skills.
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical Timeline Line */}
        <div className="absolute sm:left-1/2 left-0 top-0 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500 via-[#8245ec] to-purple-500 rounded-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0
                ? "sm:justify-end"
                : "sm:justify-start"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-white border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 overflow-hidden shadow-[0_0_20px_rgba(130,69,236,0.6)]">
              <img
                src={experience.img}
                alt={`${experience.company} logo`}
                className="w-full h-full object-contain p-1"
              />
            </div>

            {/* Experience Card */}
            <div
              className={`w-full sm:w-[42%] p-5 sm:p-7 rounded-2xl border border-white/20 bg-[#0d081f]/90 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ml-8 sm:ml-0 transform transition-all duration-300 hover:scale-[1.03] hover:border-purple-500/60 ${
                index % 2 === 0
                  ? "sm:ml-auto"
                  : "sm:mr-auto"
              }`}
            >
              {/* Logo and Main Information */}
              <div className="flex items-start gap-4 sm:gap-6">
                {/* Organization Logo */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                  <img
                    src={experience.img}
                    alt={`${experience.company} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Role, Organization and Date */}
                <div className="flex flex-col min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                    {experience.role}
                  </h3>

                  <h4 className="text-sm sm:text-base text-gray-300 mt-1 leading-relaxed">
                    {experience.company}
                  </h4>

                  <p className="text-sm text-purple-400 mt-2 font-medium">
                    {experience.date}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-5 text-gray-400 leading-relaxed text-sm sm:text-base">
                {experience.desc}
              </p>

              {/* Skills */}
              {experience.skills && experience.skills.length > 0 && (
                <div className="mt-5">
                  <h5 className="font-semibold text-white">
                    Skills & Exposure
                  </h5>

                  <ul className="flex flex-wrap gap-2 mt-3">
                    {experience.skills.map((skill, skillIndex) => (
                      <li
                        key={`${experience.id}-${skillIndex}`}
                        className="bg-[#8245ec]/20 text-purple-200 px-3 py-1.5 text-xs sm:text-sm rounded-lg border border-[#8245ec]/50 transition duration-300 hover:bg-[#8245ec]/40"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;