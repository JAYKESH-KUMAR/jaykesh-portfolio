import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">
          EDUCATION
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold max-w-3xl mx-auto leading-relaxed">
          My academic journey has built a strong foundation in computer science,
          problem-solving, and software development.
        </p>
      </div>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical Timeline Line */}
        <div className="absolute sm:left-1/2 left-0 top-0 transform -translate-x-1/2 w-1 bg-gradient-to-b from-purple-500 via-[#8245ec] to-purple-500 h-full rounded-full"></div>

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0
                ? "sm:justify-start"
                : "sm:justify-end"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-white border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 overflow-hidden shadow-[0_0_20px_rgba(130,69,236,0.6)]">
              <img
                src={edu.img}
                alt={`${edu.school} logo`}
                className="w-full h-full object-contain p-1"
              />
            </div>

            {/* Education Card */}
            <div
              className={`w-full sm:w-[42%] p-5 sm:p-7 rounded-2xl border border-white/20 bg-[#0d081f]/90 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ml-8 sm:ml-0 transform transition-all duration-300 hover:scale-[1.03] hover:border-purple-500/60 ${
                index % 2 === 0
                  ? "sm:mr-auto"
                  : "sm:ml-auto"
              }`}
            >
              {/* Logo and Main Information */}
              <div className="flex items-start gap-4 sm:gap-6">
                {/* Institution Logo */}
                <div className="w-20 h-20 sm:w-24 sm:h-20 bg-white rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                  <img
                    src={edu.img}
                    alt={`${edu.school} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Degree, Institution and Date */}
                <div className="flex flex-col min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                    {edu.degree}
                  </h3>

                  <h4 className="text-sm sm:text-base text-gray-300 mt-1 leading-relaxed">
                    {edu.school}
                  </h4>

                  <p className="text-sm text-purple-400 mt-2 font-medium">
                    {edu.date}
                  </p>
                </div>
              </div>

              {/* Grade */}
              <div className="mt-5">
                <p className="text-gray-300 font-semibold">
                  <span className="text-purple-400">
                    Grade:
                  </span>{" "}
                  {edu.grade}
                </p>
              </div>

              {/* Description */}
              <p className="mt-4 text-gray-400 leading-relaxed text-sm sm:text-base">
                {edu.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;