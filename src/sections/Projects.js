import "../styles/projects.css";

function Projects() {
  return (
    <section id="projects" className="hidden">
      <h1>Projects</h1>

      {/* Project 1 */}
      <div className="project-card">
        <h3>Cold Pressed Oils Website</h3>
        <p>
          Developed a full-stack eCommerce website using HTML, CSS, JavaScript, PHP, and MySQL with features like product display, display products details and contact via whatsapp and calling for the further inquires</p>
      </div>

      {/* Project 2 */}
      <div className="project-card">
        <h3>Blog Website</h3>
        <p>
          Created a responsive blog website using HTML, CSS, and JavaScript, allowing users to view and read blog posts with a clean and user-friendly interface.
        </p>
      </div>

    </section>
  );
}

export default Projects;
