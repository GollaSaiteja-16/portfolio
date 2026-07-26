import profile from "../assets/Saiteja.jpeg";
import resume from "../resume/RESUME.pdf";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-slate-950 text-white flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Section */}
        <div>

          <p className="text-cyan-400 text-lg font-medium">
            Hello, I'm
          </p>

          <h1 className="mt-2 text-5xl md:text-7xl font-bold">
            Golla <span className="text-cyan-400">Saiteja</span>
          </h1>

          <div className="mt-6 text-2xl md:text-3xl font-semibold text-cyan-400">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "Frontend Specialist",
                2000,
                "AI Enthusiast",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-gray-400 text-lg leading-8 max-w-xl">
            Passionate Full Stack Developer with a strong interest in building
            modern, responsive, and user-friendly web applications using
            React, JavaScript, Node.js, Express.js, and MongoDB.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#projects"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-lg font-semibold transition"
            >
              View Projects
            </a>

            <a
              href={resume}
              download
              className="border border-cyan-400 text-cyan-400 hover:bg-cyan-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Download Resume
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10 text-3xl">

            <a
              href="https://github.com/GollaSaiteja-16"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/Golla Saiteja"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:tejasai162005@gmail.com"
              className="hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

        {/* Right Section */}
        <div className="flex justify-center">

          <img
            src={profile}
            alt="Golla Saiteja"
            className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400 shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;