
const projects = [
  {
    number: "01",
    title: "DemandIQ",
    category: "Machine Learning Web Application",
    description:
      "A smart stock demand prediction system that helps businesses estimate future product demand and make better inventory decisions.",
    technologies: ["Python", "JavaScript", "Machine Learning", "MongoDB"],
    github: "",
    demo: "",
    icon: "📊",
  },
  {
    number: "02",
    title: "AI Resume Analyzer",
    category: "AI-Powered Web Application",
    description:
      "A resume analysis application designed to evaluate resumes and provide useful feedback to improve them.",
    technologies: ["React", "JavaScript", "Python"],
    github: "",
    demo: "",
    icon: "✦",
  },
  {
    number: "03",
    title: "ShopEase",
    category: "E-Commerce Website",
    description:
      "A modern e-commerce platform with shopping functionality and separate user, vendor and admin experiences.",
    technologies: ["Next.js", "JavaScript", "MongoDB"],
    github: "",
    demo: "",
    icon: "🛍️",
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Next.js",
  "MongoDB",
  "MySQL",
  "Git & GitHub",
  "Bootstrap",
];

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          YUSRA ASIF<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            SOFTWARE ENGINEERING STUDENT • WEB DEVELOPER
          </div>

          <p className="intro">HELLO, I'M YUSRA ASIF</p>

          <h1>
            Building Digital
            <br />
            Experiences That
            <br />
            <span>Make An Impact.</span>
          </h1>

          <p className="hero-description">
            I'm a Web Developer specializing in React and Next.js.
            I build modern, responsive and user-friendly websites
            that help businesses grow.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-button">
              Contact Me
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/Yusra-asif"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/yusra-asif-0831942b2/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="code-card">
            <div className="code-header">
              <div className="window-dots">
                <i></i>
                <i></i>
                <i></i>
              </div>
              <span>developer.js</span>
            </div>

            <div className="code-content">
              <p>
                <span className="purple">const</span> developer = {"{"}
              </p>
              <p className="indent">
                <span className="pink">name:</span> "Yusra Asif",
              </p>
              <p className="indent">
                <span className="pink">role:</span> "Web Developer",
              </p>
              <p className="indent">
                <span className="pink">skills:</span> [
              </p>
              <p className="indent2">"React", "Next.js",</p>
              <p className="indent2">"JavaScript", "MongoDB"</p>
              <p className="indent">],</p>
              <p className="indent">
                <span className="pink">passion:</span> "Creating"
              </p>
              <p>{"};"}</p>
              <br />
              <p>
                <span className="purple">console</span>.log(developer);
              </p>
            </div>

            <div className="code-footer">
              <span className="status-dot"></span>
              <span>Ready to build something great</span>
            </div>
          </div>

          <div className="floating-tag tag-one">
            ✦ Creative Developer
          </div>

          <div className="floating-tag tag-two">
            {"<"} Clean Code {"/>"}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div className="about-content">
          <p className="section-label">GET TO KNOW ME</p>

          <h2>
            Turning Ideas Into <span>Digital Experiences.</span>
          </h2>

          <p>
            I'm Yusra Asif, a Software Engineering student and Web Developer
            passionate about creating modern, responsive and user-friendly
            websites.
          </p>

          <p>
            I have practical experience working with React and Next.js.
            I enjoy building web applications, solving problems and turning
            ideas into functional digital products.
          </p>

          <a href="#contact" className="primary-button">
            Let's Connect ↗
          </a>
        </div>

        <div className="about-highlights">
          <div className="highlight-card">
            <span>01</span>
            <h3>Modern Development</h3>
            <p>Building websites using React and Next.js.</p>
          </div>

          <div className="highlight-card">
            <span>02</span>
            <h3>Responsive Design</h3>
            <p>Creating layouts for mobile, tablet and desktop screens.</p>
          </div>

          <div className="highlight-card">
            <span>03</span>
            <h3>Problem Solving</h3>
            <p>Turning project requirements into useful web solutions.</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-section" id="skills">
        <p className="section-label">MY TECHNICAL TOOLKIT</p>
        <h2>Skills & Technologies<span>.</span></h2>

        <p className="section-description">
          Technologies and tools included in my development toolkit.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <span className="skill-symbol">✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <p className="section-label">WHAT I CAN HELP WITH</p>
        <h2>Services I Offer<span>.</span></h2>

        <p className="section-description">
          Web development services based on my current skills and experience.
        </p>

        <div className="services-grid">
          <div className="service-card">
            <span>01 /</span>
            <h3>Website Development</h3>
            <p>
              Website development using React and Next.js.
            </p>
          </div>

          <div className="service-card">
            <span>02 /</span>
            <h3>Responsive Web Design</h3>
            <p>
              Creating layouts for different screen sizes.
            </p>
          </div>

          <div className="service-card">
            <span>03 /</span>
            <h3>Website Redesign</h3>
            <p>
              Improving website layouts and user interface design.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects-preview" id="projects">
        <p className="section-label">MY DEVELOPMENT WORK</p>

        <h2>
          Projects I've <span>Worked On.</span>
        </h2>

        <p className="projects-intro">
          A selection of web development projects showcasing my
          technical skills and practical experience.
        </p>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-visual visual-${project.number}`}>
                <span className="project-visual-number">
                  PROJECT {project.number}
                </span>

                <div className="project-visual-icon">
                  {project.icon}
                </div>

                <span className="project-visual-name">
                  {project.title}
                </span>
              </div>

              <div className="project-details">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      GitHub ↗
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  {!project.github && !project.demo && (
                    <span className="project-coming-soon">
                      
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section className="certificates-section" id="certificates">
        <p className="section-label">MY ACHIEVEMENTS</p>

        <h2>
          Experience & <span>Certifications.</span>
        </h2>

        <p className="certificate-intro">
          My professional learning journey and practical development experience.
        </p>

        <div className="certificate-card">
          <div className="certificate-image">
            <img
              src="/certificates/react-internship.webp"
              alt="Yusra Asif React Internship Certificate from Internee.pk"
            />
          </div>

          <div className="certificate-details">
            <span className="certificate-tag">
              INTERNSHIP CERTIFICATE
            </span>

            <h3>React Internship Intern</h3>

            <p className="certificate-organization">
              Internee.pk
            </p>

            <p>
              Successfully completed a 2-month virtual internship
              as a React Internship Intern at Internee.pk.
            </p>

            <div className="certificate-info">
              <span>Duration: 2 Months</span>
              <span>Type: Virtual Internship</span>
            </div>

            <a
              href="/certificates/react-internship.webp"
              target="_blank"
              rel="noreferrer"
              className="certificate-button"
            >
              View Certificate ↗
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-content">
          <p className="section-label">LET'S CONNECT</p>

          <h2>
            Have a Project in <span>Mind?</span>
          </h2>

          <p>
            Interested in discussing a web development project or
            professional opportunity? Connect with me through my
            professional profiles.
          </p>

          <div className="contact-buttons">
            <a
              href="https://www.linkedin.com/in/yusra-asif-0831942b2/"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Connect on LinkedIn ↗
            </a>

            <a
              href="https://github.com/Yusra-asif"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              Visit GitHub ↗
            </a>
          </div>
        </div>

        <div className="contact-decoration">
          <span>WEB DEVELOPER</span>
          <strong>
            Let's Build
            <br />
            Together.
          </strong>
          <span className="contact-star">✦</span>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          YUSRA ASIF<span>.</span>
        </a>

        <p>Designed & built by Yusra Asif.</p>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>

        <div className="footer-bottom">
          © 2026 Yusra Asif. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
