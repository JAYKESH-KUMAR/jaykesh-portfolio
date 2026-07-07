import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          SKILLS
        </h2>

        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3"></div>

        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold max-w-3xl mx-auto leading-relaxed">
          Technologies and tools I use to build full-stack applications,
          real-time systems, SaaS platforms, and modern web experiences.
        </p>
      </div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 py-8">
        {SkillsInfo.map((category) => (
          <Tilt
            key={category.title}
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            perspective={1200}
            scale={1.02}
            transitionSpeed={700}
            gyroscope={false}
            className="h-full"
          >
            {/* Category Card */}
            <div className="h-full bg-[#0d081f]/90 backdrop-blur-md px-5 sm:px-7 py-7 rounded-2xl border border-white/20 shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] transition-all duration-300 hover:border-[#8245ec]/70">
              
              {/* Category Title */}
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-300 mb-6 text-center">
                {category.title}
              </h3>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-center gap-2 min-h-[48px] bg-[#131025]/80 border border-gray-700 rounded-xl py-2 px-2 transition-all duration-300 hover:border-[#8245ec] hover:bg-[#8245ec]/10 hover:scale-[1.03]"
                  >
                    {/* Skill Logo */}
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-6 h-6 sm:w-8 sm:h-8 object-contain flex-shrink-0"
                      loading="lazy"
                    />

                    {/* Skill Name */}
                    <span className="text-xs sm:text-sm text-gray-300 font-medium text-center leading-tight">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Skills;