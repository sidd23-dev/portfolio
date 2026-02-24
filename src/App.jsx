import { useState, useEffect } from 'react'
import './App.css'
import profileImage from '../img/sajuimg.jpeg'
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  MapPin,
  Download,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  Code,
  Star,
  Database,
  Wrench
} from 'lucide-react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
            <span className="logo-text">Sidharth</span>
          </a>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase()) }}
              >
                {item}
              </a>
            ))}
          </div>

          <button className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-particles"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I am</p>
            <h1 className="hero-title">
              <span className="gradient-text">Sidharth Saju</span>
            </h1>
            <h2 className="hero-subtitle">Frontend Dev </h2>
            <p className="hero-description">
              Engineering student focused on frontend and Flutter development, with hands-on experience 
              building web and cross-platform applications involving authentication, databases, and 
              real-time data handling. Actively exploring Software Development trends.
            </p>
            
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>
                Get in Touch
              </a>
              <a href="#projects" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>
                View Projects
              </a>
            </div>

            <div className="hero-socials">
              <a href="mailto:sidharthsaju91@gmail.com" className="social-link" title="Email">
                <Mail size={20} />
              </a>
              <a href="tel:+917907127746" className="social-link" title="Phone">
                <Phone size={20} />
              </a>
              <a href="https://linkedin.com/in/sidharth-saju-1580793a9/" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/sidd23-dev" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-wrapper">
              <div className="image-glow"></div>
              <img src={profileImage} alt="Sidharth Saju" />
              <div className="image-ring"></div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>
          <span>Scroll to explore</span>
          <ChevronDown size={20} className="bounce" />
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Get to know the person behind the profile</p>
          </div>

          <div className="about-content">
            <div className="about-image">
              <img src={profileImage} alt="Sidharth Saju" />
            </div>
            
            <div className="about-text">
              <p>
                I am an Engineering student pursuing B.Tech in Information Technology at Amal Jyothi College 
                of Engineering, Kanjirappally. I am focused on frontend and Flutter development, with hands-on 
                experience building web and cross-platform applications.
              </p>
              <p>
                My expertise includes working with authentication systems, databases, and real-time data handling. 
                I am actively exploring Software Development trends and continuously improving my skills.
              </p>
              <p>
                I am fluent in English and Malayalam. My hobbies include reading and drawing, which help me 
                maintain creativity and a balanced approach to problem-solving.
              </p>

              <div className="about-details">
                <div className="detail-item">
                  <span className="detail-label">Date of Birth:</span>
                  <span className="detail-value">16 May 2005</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Nationality:</span>
                  <span className="detail-value">Indian</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">Kottayam, Kerala, India</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Hobbies:</span>
                  <span className="detail-value">Reading, Drawing</span>
                </div>
              </div>

              <div className="about-stats">
                <div className="stat-item">
                  <GraduationCap size={24} />
                  <div>
                    <span className="stat-value">BTech IT</span>
                    <span className="stat-label">Pursuing</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Code size={24} />
                  <div>
                    <span className="stat-value">Frontend</span>
                    <span className="stat-label">Developer</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Star size={24} />
                  <div>
                    <span className="stat-value">Flutter</span>
                    <span className="stat-label">Developer</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="experience">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Education</h2>
            <p className="section-subtitle">My academic journey</p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Bachelor of Technology - Information Technology</h3>
                  <span className="timeline-date">2023 - 2027 (Pursuing)</span>
                </div>
                <p className="timeline-company">Amal Jyothi College of Engineering, Kanjirappally</p>
                <p className="timeline-description">
                  Pursuing BTech in Information Technology with focus on software development, 
                  web technologies, and cross-platform application development.
                </p>
                <div className="timeline-tags">
                  <span>CGPA: 5.99</span>
                  <span>Information Technology</span>
                  <span>Software Development</span>
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Higher Secondary Education (STD XII)</h3>
                  <span className="timeline-date">2021 - 2023</span>
                </div>
                <p className="timeline-company">SVRV NSS HSS, Vazhoor</p>
                <p className="timeline-description">
                  Completed higher secondary education with strong academic performance, 
                  building foundation for engineering studies.
                </p>
                <div className="timeline-tags">
                  <span>Grade: 78%</span>
                  <span>Science Stream</span>
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Secondary Education (STD X)</h3>
                  <span className="timeline-date">2020 - 2021</span>
                </div>
                <p className="timeline-company">SVRV NSS HSS, Vazhoor</p>
                <p className="timeline-description">
                  Completed secondary education with excellent academic performance.
                </p>
                <div className="timeline-tags">
                  <span>Grade: 95%</span>
                  <span>Academics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-subtitle">Technologies and tools I work with</p>
          </div>

          <div className="skills-grid">
            <div className="skill-category">
              <h3><Code size={20} /> Programming Languages</h3>
              <div className="skill-tags">
                <span className="skill-tag">HTML</span>
                <span className="skill-tag">CSS</span>
                <span className="skill-tag">JavaScript</span>
                <span className="skill-tag">C</span>
                <span className="skill-tag">Python</span>
                <span className="skill-tag">Java</span>
                <span className="skill-tag">Dart</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Star size={20} /> Frameworks & Libraries</h3>
              <div className="skill-tags">
                <span className="skill-tag highlight">Node.js</span>
                <span className="skill-tag highlight">Express</span>
                <span className="skill-tag highlight">Flutter</span>
                <span className="skill-tag highlight">React</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Database size={20} /> Databases</h3>
              <div className="skill-tags">
                <span className="skill-tag">MongoDB</span>
                <span className="skill-tag">MySQL</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Wrench size={20} /> Tools</h3>
              <div className="skill-tags">
                <span className="skill-tag">Git</span>
                <span className="skill-tag">GitHub</span>
                <span className="skill-tag">Visual Studio Code</span>
                <span className="skill-tag">Postman</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Briefcase size={20} /> Strengths</h3>
              <div className="skill-tags">
                <span className="skill-tag highlight">Problem Solving</span>
                <span className="skill-tag highlight">Self-Learning</span>
                <span className="skill-tag highlight">Team Communication</span>
                <span className="skill-tag highlight">Effective Collaborator</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Star size={20} /> Spoken Languages</h3>
              <div className="skill-tags">
                <span className="skill-tag">English</span>
                <span className="skill-tag">Malayalam</span>
              </div>
            </div>
          </div>

          <div className="skills-summary">
            <div className="summary-card">
              <span className="summary-icon">💻</span>
              <span className="summary-text">Frontend Developer</span>
            </div>
            <div className="summary-card">
              <span className="summary-icon">📱</span>
              <span className="summary-text">Flutter Developer</span>
            </div>
            <div className="summary-card">
              <span className="summary-icon">🗄️</span>
              <span className="summary-text">Database Management</span>
            </div>
            <div className="summary-card">
              <span className="summary-icon">🤝</span>
              <span className="summary-text">Team Player</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">Some of my recent work</p>
          </div>

          <div className="projects-grid">
            <div className="project-card">
              <div className="project-icon">🗳️</div>
              <h3>Voting System</h3>
              <p className="project-tech">Java Swing, MySQL, JDBC</p>
              <p className="project-description">
                Built a Java Swing-based online voting system with MySQL backend. Used JDBC for 
                dynamic candidate retrieval and vote validation. Ensured one vote per voter through 
                backend checks and database logic.
              </p>
              <div className="project-tags">
                <span>Java Swing</span>
                <span>MySQL</span>
                <span>JDBC</span>
                <span>Backend Logic</span>
              </div>
            </div>

            <div className="project-card">
              <div className="project-icon">💼</div>
              <h3>Investor Connect</h3>
              <p className="project-tech">HTML, JavaScript, CSS, Node.js, Express, MongoDB</p>
              <p className="project-description">
                Developed a responsive web application using HTML, CSS, JavaScript, and jQuery. 
                Implemented real-time form validation and OTP-based user verification. Used localStorage 
                for client-side data persistence and profile management.
              </p>
              <div className="project-tags">
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
                <span>Full Stack</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle">Let us connect and explore opportunities together</p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Feel free to reach out to me for opportunities, collaborations, or just to say hello!</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <Mail size={24} />
                  <div>
                    <span className="contact-label">Email</span>
                    <a href="mailto:sidharthsaju91@gmail.com">sidharthsaju91@gmail.com</a>
                  </div>
                </div>
                
                <div className="contact-item">
                  <Phone size={24} />
                  <div>
                    <span className="contact-label">Phone</span>
                    <a href="tel:+917907127746">+91 79071 27746</a>
                  </div>
                </div>
                
                <div className="contact-item">
                  <MapPin size={24} />
                  <div>
                    <span className="contact-label">Address</span>
                    <span>Thavalappara (H), Chamampathal, Vazhoor P.O, Kottayam, Kerala, India</span>
                  </div>
                </div>

                <div className="contact-item">
                  <Linkedin size={24} />
                  <div>
                    <span className="contact-label">LinkedIn</span>
                    <a href="https://linkedin.com/in/sidharth-saju-1580793a9/" target="_blank" rel="noopener noreferrer">sidharth-saju-1580793a9</a>
                  </div>
                </div>

                <div className="contact-item">
                  <Github size={24} />
                  <div>
                    <span className="contact-label">GitHub</span>
                    <a href="https://github.com/sidd23-dev" target="_blank" rel="noopener noreferrer">sidd23-dev</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="Your email" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" placeholder="Your message" required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="logo-text">Sidharth Saju</span>
              <p>Frontend & Flutter Developer</p>
            </div>
            
            <div className="footer-socials">
              <a href="mailto:sidharthsaju91@gmail.com" className="social-link">
                <Mail size={20} />
              </a>
              <a href="https://linkedin.com/in/sidharth-saju-1580793a9/" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/sidd23-dev" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={20} />
              </a>
              <a href="tel:+917907127746" className="social-link">
                <Phone size={20} />
              </a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2026 Sidharth Saju</p>

          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
