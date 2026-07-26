function Projects() {
  const projects = [
    {
      title: "AI Interview Portal",
      description:
        "An AI-powered interview preparation platform that provides AI-generated interview questions, mock interviews, and personalized feedback to help users improve their technical and HR interview skills.",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "AI API",
        "JWT",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Face Recognition Attendance System",
      description:
        "A smart attendance management system that uses face recognition technology to automatically identify registered users and record attendance in real time.",
      technologies: [
        "Python",
        "OpenCV",
        "Flask",
        "Firebase",
        "Face Recognition",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A modern and responsive portfolio website built using React and Tailwind CSS to showcase my skills, projects, resume, and contact information with a clean user interface.",
      technologies: [
        "React",
        "Tailwind CSS",
        "JavaScript",
        "Vite",
        "React Icons",
      ],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-cyan-400">
          My Projects
        </h2>

        <p className="text-center text-gray-400 mt-4">
          Here are some projects I've worked on.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20 transition duration-300"
            >
              <h3 className="text-2xl font-bold">{project.title}</h3>

              <p className="text-gray-400 mt-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 mt-8">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-cyan-500 px-5 py-2 rounded-lg hover:bg-cyan-600 transition"
                >
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-cyan-400 px-5 py-2 rounded-lg hover:bg-cyan-500 hover:text-white transition"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;