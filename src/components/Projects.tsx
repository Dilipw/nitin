const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-indigo-400 mb-10">
        Projects
      </h2>

      <div className="bg-gray-800 p-8 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold mb-3">Penny Flow</h3>
        <p className="text-gray-400">
          Multi-user expense tracker built with Laravel. Includes
          authentication, dashboard analytics, CRUD operations,
          and PDF/Excel export functionality.
        </p>
      </div>
    </section>
  );
};

export default Projects;