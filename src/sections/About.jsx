function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-900 text-white flex items-center justify-center px-6"
    >
      <div className="max-w-4xl text-center">
        <h2 className="text-4xl font-bold text-cyan-400 mb-6">
          About Me
        </h2>

        <p className="text-lg leading-8 text-gray-300">
          Hello! I'm <span className="font-semibold text-white">Golla Saiteja</span>,
          a passionate Full Stack Developer and Frontend Specialist with a strong
          interest in Artificial Intelligence. I enjoy building responsive,
          user-friendly web applications using modern technologies like React,
          JavaScript, Node.js, Express.js, and MongoDB.

          <br /><br />

          I love solving real-world problems through technology and continuously
          learning new tools and frameworks to improve my development skills.
        </p>
      </div>
    </section>
  );
}

export default About;