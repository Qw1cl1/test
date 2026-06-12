import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Portfolio.css';

const Portfolio = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const skills = [
    { name: 'React', level: 95 },
    { name: 'Node.js', level: 90 },
    { name: 'JavaScript', level: 92 },
    { name: 'TypeScript', level: 85 },
    { name: 'MongoDB', level: 88 },
    { name: 'CSS/SASS', level: 90 },
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task manager with real-time updates',
      tech: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
    },
    {
      title: 'AI Dashboard',
      description: 'Analytics dashboard powered by machine learning',
      tech: ['Python', 'React', 'TensorFlow', 'D3.js'],
    },
  ];

  const experiences = [
    {
      role: 'Senior Full Stack Developer',
      company: 'Tech Corp',
      period: '2022 - Present',
      description: 'Leading development of scalable web applications',
    },
    {
      role: 'Full Stack Developer',
      company: 'StartUp Inc',
      period: '2020 - 2022',
      description: 'Built and maintained multiple client projects',
    },
    {
      role: 'Frontend Developer',
      company: 'Digital Agency',
      period: '2018 - 2020',
      description: 'Created responsive and interactive UIs',
    },
  ];

  return (
    <div className="portfolio-container">
      <nav className="glass-nav">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="nav-logo"
        >
          {user?.name || 'Portfolio'}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="nav-links"
        >
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <h1 className="gradient-text">Hello, I'm {user?.name}</h1>
          <p className="hero-subtitle">Full Stack Developer & Designer</p>
          <p className="hero-description">
            Creating beautiful, functional, and user-centered digital experiences
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="cta-button"
          >
            View My Work
          </motion.a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card about-card"
        >
          <h2>About Me</h2>
          <p>
            I'm a passionate full-stack developer with expertise in building modern web applications.
            With years of experience in both frontend and backend technologies, I create seamless
            and efficient solutions that drive business growth and enhance user experience.
          </p>
          <p>
            When I'm not coding, you can find me exploring new technologies, contributing to
            open-source projects, or sharing knowledge with the developer community.
          </p>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills-section">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Skills & Expertise
        </motion.h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="skill-item glass-card"
            >
              <div className="skill-header">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="skill-progress"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="project-card glass-card"
              whileHover={{ y: -10 }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-tags">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Work Experience
        </motion.h2>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="experience-item glass-card"
            >
              <div className="experience-header">
                <h3>{exp.role}</h3>
                <span className="company">{exp.company}</span>
              </div>
              <span className="period">{exp.period}</span>
              <p>{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="contact-card glass-card"
        >
          <h2>Get In Touch</h2>
          <p>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="contact-links">
            <a href="mailto:hello@example.com" className="contact-link">
              📧 hello@example.com
            </a>
            <a href="#" className="contact-link">
              💼 LinkedIn
            </a>
            <a href="#" className="contact-link">
              🐙 GitHub
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="portfolio-footer">
        <p>© 2024 {user?.name}. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio;
