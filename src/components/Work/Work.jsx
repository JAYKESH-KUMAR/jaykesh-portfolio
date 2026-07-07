import React, { useEffect, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  // Close modal with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        handleCloseModal();
      }
    };

    if (selectedProject) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Heading */}
      <div className="text-center mb-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          PROJECTS
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold max-w-3xl mx-auto leading-relaxed">
          A selection of full-stack applications I have built, featuring SaaS
          workflows, real-time communication, multi-vendor commerce,
          authentication, payments, and modern backend integrations.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projects.map((project) => (
          <article
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="group bg-[#0d081f]/90 backdrop-blur-md rounded-2xl border border-white/20 shadow-[0_0_20px_1px_rgba(130,69,236,0.25)] overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-[#8245ec]/70 hover:shadow-[0_0_30px_2px_rgba(130,69,236,0.4)]"
          >
            {/* Project Image */}
            <div className="p-4">
              <div className="w-full aspect-video bg-[#131025] rounded-xl overflow-hidden border border-white/10">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Project Information */}
            <div className="px-6 pb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5 line-clamp-3">
                {project.description}
              </p>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={`${project.id}-${tag}`}
                    className="bg-[#251f38] text-xs font-semibold text-purple-400 rounded-full px-3 py-1.5 border border-purple-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Details Hint */}
              <p className="text-sm text-purple-400 font-medium mt-5">
                Click to view project details →
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="bg-[#0d081f] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/20 shadow-[0_0_40px_rgba(130,69,236,0.35)] relative"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#8245ec] transition-all duration-300"
              aria-label="Close project details"
            >
              <FiX size={26} />
            </button>

            {/* Modal Project Image */}
            <div className="w-full bg-[#131025] p-4 sm:p-6">
              <div className="w-full aspect-video rounded-xl overflow-hidden border border-white/10">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} project preview`}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <h3
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white mb-4"
              >
                {selectedProject.title}
              </h3>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Modal Technology Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={`modal-${selectedProject.id}-${tag}`}
                    className="bg-[#251f38] text-xs sm:text-sm font-semibold text-purple-400 rounded-full px-3 py-1.5 border border-purple-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02]"
                >
                  <FaGithub size={20} />
                  View Code
                </a>

                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white px-5 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02]"
                >
                  <FaExternalLinkAlt size={17} />
                  View Live
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;