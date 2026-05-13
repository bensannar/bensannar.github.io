const ProjectList = () => {
    const projects = [
        { title: "Jeu en C++", tech: "C++, SFML", desc: "Développement d'un jeu interactif..." },
        { title: "Site EduLearn", tech: "HTML, CSS, JS", desc: "Plateforme éducative moderne..." }
    ];

    return (
        <div className="projects-grid">
            {projects.map((p, index) => (
                <div key={index} className="project-card">
                    <div className="project-content">
                        <h3>{p.title}</h3>
                        <p className="project-desc">{p.desc}</p>
                        <div className="project-tech">
                            <span>{p.tech}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

// Rendering l-composant f l-div li 3ndha id="projects-root"
// Khass d-diri f l-HTML: <div id="projects-root"></div> wast section projects
// ReactDOM.render(<ProjectList />, document.getElementById('projects-root'));