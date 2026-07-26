function Skills() {
  const skills = [
    {
      category: "Programming Languages",
      items: ["Java", "Python", "JavaScript"],
    },
    {
      category: "Web Development",
      items: ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
    },
    {
      category: "AI Skills",
      items: ["Machine Learning", "Python"],
    },
    {
      category: "Databases",
      items: ["SQL", "DBMS", "PostgreSQL"],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          My Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 transition duration-300"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="bg-cyan-500/20 text-cyan-300 px-4 py-2 rounded-full text-sm font-medium hover:bg-cyan-500 hover:text-black transition"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;