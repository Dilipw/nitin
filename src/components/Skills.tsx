const Skills = () => {
  const skills = [
    "PHP",
    "Laravel",
    "MySQL",
    "SQL",
    "Drupal",
    "HTML",
    "CSS",
    "Python",
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900 px-6">
      <h2 className="text-3xl font-bold text-indigo-400 text-center mb-10">
        Skills
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-lg text-center hover:bg-indigo-500 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;