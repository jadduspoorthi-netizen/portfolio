const projects = [
  "Portfolio Website",
  "Weather App",
  "Todo App"
];

function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-8 bg-gray-900 text-white"
    >

      <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 p-8 rounded-2xl text-center hover:scale-105 transition duration-300"
          >

            <h3 className="text-2xl font-semibold">
              {project}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;