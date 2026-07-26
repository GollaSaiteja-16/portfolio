import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Golla Saiteja. All Rights Reserved.
        </p>

        <div className="flex gap-6 text-2xl my-4 md:my-0">
          <a
            href="https://github.com/GollaSaiteja-16"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href= "https://www.linkedin.com/in/golla-saiteja-36b363285/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            <FaLinkedin />
          </a>
        </div>

        <p className="flex items-center gap-2">
          Made with <FaHeart className="text-red-500" /> using React & Tailwind
        </p>

      </div>
    </footer>
  );
}

export default Footer;