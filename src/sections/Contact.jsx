import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-cyan-400">Contact Me</h2>

        <p className="text-gray-400 mt-4">
          I'm always open to internships, collaborations, and exciting
          opportunities. Feel free to reach out!
        </p>

        <div className="mt-12 bg-slate-900 rounded-2xl p-8 shadow-lg">
          <div className="space-y-6 text-lg">

            <div className="flex items-center justify-center gap-4">
              <FaEnvelope className="text-cyan-400 text-2xl" />
              <a
                href="mailto:tejasai162005@gmail.com"
                className="hover:text-cyan-400"
              >
                tejasai162005@gmail.com
              </a>
            </div>

            <div className="flex items-center justify-center gap-4">
              <FaPhone className="text-cyan-400 text-2xl" />
              <span>+91 9014332943</span>
            </div>

            <div className="flex justify-center gap-8 mt-10">

              <a
                href="https://github.com/GollaSaiteja-16"
                target="_blank"
                rel="noopener noreferrer"
                className="text-4xl hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/golla-saiteja-36b363285/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-4xl hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;