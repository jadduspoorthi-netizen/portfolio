const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React JS",
  "Tailwind CSS",
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-8 bg-gray-950 text-white"
    >

      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-5xl mx-auto">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-2xl text-center hover:scale-105 transition duration-300"
          >
            <h3 className="text-lg font-semibold">
              {skill}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;