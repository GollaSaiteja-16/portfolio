import { FaGraduationCap } from "react-icons/fa";

function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-cyan-400 text-center mb-12">
          Education
        </h2>

        <div className="space-y-8">

          {/* B.Tech */}
          <div className="bg-slate-800 rounded-xl p-8 shadow-lg hover:shadow-cyan-500/20 transition">
            <div className="flex items-start gap-5">
              <FaGraduationCap className="text-4xl text-cyan-400 mt-1" />

              <div>
                <h3 className="text-2xl font-bold">
                  Bachelor of Technology (B.Tech)
                </h3>

                <p className="text-cyan-300">
                  Computer Science and Engineering
                </p>

                <p className="text-gray-400 mt-2">
                  2024 – 2027
                </p>

                <p className="text-gray-400">
                  RGMCET
                </p>

                <p className="text-gray-500 mt-2">
                  Currently pursuing B.Tech with a focus on Full Stack
                  Development, Artificial Intelligence, Machine Learning,
                  and Software Engineering.
                </p>
              </div>
            </div>
          </div>

          {/* Diploma */}
          <div className="bg-slate-800 rounded-xl p-8 shadow-lg hover:shadow-cyan-500/20 transition">
            <div className="flex items-start gap-5">
              <FaGraduationCap className="text-4xl text-cyan-400 mt-1" />

              <div>
                <h3 className="text-2xl font-bold">
                  Diploma
                </h3>

                <p className="text-cyan-300">
                  Computer Engineering
                </p>

                <p className="text-gray-400 mt-2">
                  2021 – 2024
                </p>

                <p className="text-gray-400">
                  BIT INSTITUTE OF TECHNOLOGY
                </p>

                <p className="text-gray-500 mt-2">
                  Built a strong foundation in programming, databases,
                  networking, and software development through practical
                  laboratory sessions and academic projects.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;