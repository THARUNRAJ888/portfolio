import './styles.css';
import profilePic from "./assets/profile.jpg";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <h2>Tharun Raj. T</h2>
            <p>Aspiring Full Stack Developer</p>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
          <img src={profilePic} alt="Tharun Raj. T" className="profile-image" />
          </div>
          <div className="hero-right">
          <h1>Hi, I'm Tharun Raj. T</h1>
          <h2>Aspiring Full Stack Developer & MSc Mathematics Graduate</h2>
          <p>
            Passionate about creating innovative web solutions and solving complex problems.
            I combine mathematical thinking with modern web technologies to build applications
            that make a difference. Always eager to learn and grow in the ever-evolving world
            of technology.
          </p>
          <a href="#projects" className="cta-button">View My Work</a>
          <div className="visionary-card">
            <h3>My Vision</h3>
            <p>
              I aspire to grow as a full stack developer who builds clean, user-friendly
              applications that solve real-world problems. By combining strong mathematical
              thinking with modern technologies, I aim to create impactful solutions while
              continuously learning and adapting to new challenges in the tech landscape.
            </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <p className="about-description">
            I’m an MSc Mathematics graduate who found a strong passion for building modern digital experiences. 
            My journey from solving complex equations to writing clean code has shaped the way I approach problems—with logic, precision, and a keen eye for detail.<br /><br />
            Today, I’m an aspiring full stack developer who loves turning ideas into interactive, user-friendly web applications. I enjoy working across both frontend and backend, creating seamless experiences that blend design, functionality, and performance.<br /><br />
            With a growing interest in data visualization and a solid foundation in analytical thinking, I bring a unique perspective to development—combining mathematical clarity with creative problem-solving. I’m always curious, always learning, and always excited to explore new technologies that help me build better solutions.
            As a fresher, I’m ready to collaborate, contribute, and keep leveling up while working on meaningful real-world projects.
          </p>
          <div className="info-grid">
            <div className="info-card">
              <h4>Name</h4>
              <p>T. Tharun Raj</p>
            </div>
            <div className="info-card">
              <h4>Degree</h4>
              <p>MSc Mathematics</p>
            </div>
            <div className="info-card">
              <h4>Location</h4>
              <p>Tamil Nadu, India</p>
            </div>
            <div className="info-card">
              <h4>Interests</h4>
              <p>Web Development, Teaching, Problem Solving</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Frontend Development</h3>
              <div className="skill-badges">
                <span className="skill-badge">HTML</span>
                <span className="skill-badge">CSS</span>
                <span className="skill-badge">JavaScript</span>
                <span className="skill-badge">React</span>
                <span className="skill-badge">Responsive Design</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Backend Development</h3>
              <div className="skill-badges">
                <span className="skill-badge">Node.js</span>
                <span className="skill-badge">Express.js</span>
                <span className="skill-badge">REST APIs</span>
                <span className="skill-badge">MongoDB</span>
                <span className="skill-badge">MySQL</span>
              </div>
            </div>
            <div className="skill-category">
              <h3>Other Skills</h3>
              <div className="skill-badges">
                <span className="skill-badge">Git & GitHub</span>
                <span className="skill-badge">Problem Solving</span>
                <span className="skill-badge">Communication</span>
                <span className="skill-badge">Team Collaboration</span>
                <span className="skill-badge">Netlify</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="resume" className="resume-section">
        <div className="container">
          <h2 className="section-title">Resume</h2>
          <p>Download my resume to learn more about my experience and qualifications.</p>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="resume-button">
            View My Resume
          </a>
        </div>
      </section>

      <section id="education" className="education-section">
        <div className="container">
          <h2 className="section-title">Education</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>MERN stack development</h3>
                <p className="institution"> Hyperlaunch, Chennai</p>
                <p className="year">05/2025- 10/2025</p>
                <p className="description"> I have Successfully completed a MERN Stack development course in Chennai, gaining practical skills in building full-stack web applications. And, worked with React, Node.js, Express.js, and MongoDB to understand frontend, backend, and database integration. By then, I have developed real-time projects that strengthened my knowledge of APIs, CRUD operations, and deployment workflows using Netlify.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Master of Science in Mathematics</h3>
                <p className="institution"> Bharathiar University, Coimbatore</p>
                <p className="year">2023 - 2025</p>
                <p className="description">
                  Successfully completed advanced studies in Mathematics with a strong foundation in analytical thinking, logical reasoning, and problem-solving.
                </p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3>Bachelor of Science in Mathematics</h3>
                <p className="institution">Government arts and science college, Idappadi</p>
                <p className="year">2020 - 2023</p>
                <p className="description">
                Built a strong foundation in core mathematical concepts, analytical thinking, and logical reasoning.
Gained hands-on experience in problem-solving, statistical analysis, and advanced mathematical methods.
Developed a structured, detail-oriented approach that supports my skills in programming and web development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3>Ecommerce Shopping Cart <a href="https://getroost.netlify.app/"  target="_blank" rel="noopener noreferrer" className="project-link">🔗</a></h3>
              <p>
              1. I developed a complete Shopping Cart web application featuring dynamic product filtering, price sorting, and real-time cart management. <br /> 2. The application allows users to easily browse products, filter items by category or price range, and sort them based on their preferences. <br /> 3. It includes a fully responsive product grid and a clean, user-friendly interface that works smoothly across all screen sizes. <br /> 4. Moreover, users can add items to the cart, update quantities, remove products, and instantly view their updated total price. <br /> 5.The entire project was built using JavaScript and React, with reusable components for product cards, filters, sorting options, and cart items. <br /> 6. I focused on creating a seamless user experience, optimized performance, and a visually appealing layout using modern CSS. <br /> This project highlights my skills in frontend development, state management, UI design, and building interactive real-world applications.
              </p>
              <div className="project-tags">
                <span className="tag">HTML</span>
                <span className="tag">CSS</span>
                <span className="tag">JavaScript</span>
                <span className="tag">React</span>
                <span className="tag">Responsive Design</span>
                <span className="tag">Nodejs</span>
                <span className="tag">Expressjs</span>
                <span className="tag">MongoDB</span>
                <span className="tag">GitHub</span>

              </div>
            </div>
            <div className="project-card">
              <h3>Personal Portfolio Website </h3>
              <p>
                1. I created a responsive personal portfolio website to showcase my projects, skills, and achievements in a clean and organized way. <br />
                2. The site includes smooth animations, easy navigation, and a user-friendly layout that works well on all devices. <br /> 
                3. It highlights my work, education, and strengths while giving visitors a clear overview of who I am as a developer. <br /> 
                4. This project demonstrates my ability to build clean interfaces, structure content effectively, and use modern web technologies to create a professional online presence.
              </p>
              <div className="project-tags">
                <span className="tag">React</span>
                <span className="tag">CSS</span>
                <span className="tag">Responsive Design</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="achievements" className="achievements-section">
        <div className="container">
          <h2 className="section-title">Achievements</h2>
          <div className="achievements-grid">
            <div className="achievement-card">
              <div className="achievement-icon">🏆</div>
              <h3>5th Std Robotic Competition</h3>
              <p>Achieved State Level Selection in the 5th Standard Robotic Competition, showcasing strong creativity and problem-solving skills from an early age.</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-icon">🎓</div>
              <h3>MSc Mathematics Graduate</h3>
              <p>Successfully completed my MSc in Mathematics with a strong foundation in analytical thinking, logical reasoning, and problem-solving.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="container">
          <h2 className="section-title">Contact Me</h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <h4>Email</h4>
                <p>tharunraj.good22@gmail.com</p>
              </div>
              <div className="contact-item">
                <h4>Phone</h4>
                <p>+91 7845199229</p>
              </div>
            </div>
<form 
  className="contact-form"
  action="https://formspree.io/f/mgvgzzve"
  method="POST"
>
  <div className="form-group">
    <label htmlFor="name">Name</label>
    <input type="text" id="name" name="name" placeholder="Your Name" required />
  </div>

  <div className="form-group">
    <label htmlFor="email">Email</label>
    <input type="email" id="email" name="email" placeholder="your.email@example.com" required />
  </div>

  <div className="form-group">
    <label htmlFor="message">Message</label>
    <textarea id="message" name="message" rows="5" placeholder="Your message here..." required></textarea>
  </div>

  <button type="submit" className="submit-button">Send Message</button>
</form>

          </div>
        </div>
      </section>

     <footer className="footer">
  <div className="footer-content">

    <div className="footer-brand">
      <h3>Tharun Raj. T</h3>
      <p>Full Stack Developer in the making — MERN enthusiast & problem solver.</p>
    </div>

    <div className="footer-social">
      <a href="https://www.linkedin.com/in/tharunraj-t-644752307" target="_blank" rel="noopener noreferrer">🔗 LinkedIn</a>
      <a href="https://github.com/THARUNRAJ888" target="_blank" rel="noopener noreferrer">💻 GitHub</a>
      <a href="mailto:tharunraj.good22@gmail.com" target="_blank" rel="noopener noreferrer">✉️ Email</a>
      <a href="https://www.instagram.com/tn_.tharun" target="_blank" rel="noopener noreferrer">📸 Instagram</a>
      <a href="https://wa.me/917845199229" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
    </div>

    <div className="footer-links">
      <a href="#home">Home</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-copyright">
      <p>© 2025 T. Tharun Raj. All rights reserved.</p>
    </div>

  </div>
</footer>

    </div>
  );
}

export default App;
