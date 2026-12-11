
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Gowri Grandhi<span></span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's talk <span>↗</span>
        </a>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="status-dot"></span>
              COMPUTER SCIENCE STUDENT · DEVELOPER
            </p>

            <div className="hero-actions">
              <a href="#work" className="primary-button">
                Explore my work <span>↗</span>
              </a>
            </div>

            <p className="hero-description">
              I'm Gowri Lalitha Sriya, a CSE student who enjoys turning
              ideas into useful digital experiences from thoughtful
              interfaces to practical backend solutions.
            </p>

            <div className="hero-note">
              <span className="note-line"></span>
              <span>Currently learning, building and growing.</span>
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="hero-visual">
            <div className="portrait-placeholder">
              <img
                src="/gowri.png"
                alt="Gowri Grandhi"
                className="profile-photo"
              />
            </div>
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>CURIOUS BY NATURE</span>
            <span className="strip-dot"></span>
            <span>BUILDER BY CHOICE</span>
            <span className="strip-dot"></span>
            <span>ALWAYS LEARNING</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section-wrap section-space" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 — A LITTLE INTRODUCTION</p>

            <h2>
              More than just
              <br />
              <span>writing code.</span>
            </h2>
          </div>

          <div className="about-content">
            <p className="about-lead">
              I’m a third-year Computer Science student at Shri Vishnu
              Engineering College for Women.
            </p>

            <p>
              I enjoy exploring how technology works and finding ways to
              make it useful. My interests span frontend development,
              backend systems and problem solving. I like learning by
              building experimenting with an idea, figuring things out
              and improving along the way.
            </p>

            <div className="skill-groups">
              <div>
                <span className="skill-label">LANGUAGES</span>
                <p>Java · Python · C · JavaScript</p>
              </div>

              <div>
                <span className="skill-label">DEVELOPMENT</span>
                <p>React · Flask · FastAPI · HTML · CSS</p>
              </div>

              <div>
                <span className="skill-label">FOUNDATIONS</span>
                <p>DSA · OOP · DBMS · REST APIs</p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="experience-section" id="experience">
          <div className="section-wrap">
            <p className="eyebrow">02 — EXPERIENCE</p>

            <div className="experience-card">
              <div className="experience-top">
                <div>
                  <span className="experience-company">AMAZON</span>

                  <h2>Support Engineer Intern (CSA)</h2>

                  <p className="experience-type">
                    May – July 2026 · 2 Months · Bangalore
                  </p>
                </div>
              </div>

              <div className="experience-divider"></div>

              <h3 className="experience-project-title">
                Project: Cloud Guardian
              </h3>

              <p className="experience-description">
                Worked on Cloud Guardian, an AWS-based platform designed
                to identify idle resources across active cloud accounts
                and provide insights for better resource utilization
                and cost optimization.
              </p>

              <ul className="experience-points">
                <li>
                  Worked with cloud infrastructure monitoring and idle
                  resource detection.
                </li>

                <li>
                  Contributed to interactive dashboards for visualizing
                  cloud metrics.
                </li>

                <li>
                  Explored recommendation logic to improve infrastructure
                  usage and identify cost-saving opportunities.
                </li>

                <li>
                  Collaborated in an Agile/Scrum development environment.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="work-section" id="work">
          <div className="section-wrap">
            <div className="work-heading">
              <div>
                <p className="eyebrow">03 — SELECTED PROJECTS</p>

                <h2>
                  Things I've <span>made.</span>
                </h2>
              </div>

              <p className="work-intro">
                A few projects where I explored ideas, solved problems
                and learned by building.
              </p>
            </div>

            {/* PROJECT ONE */}
            <article className="project-card project-one">
              <div className="project-info">
                <span className="project-number">
                  01 / WEB APPLICATION
                </span>

                <h3>FreelanceFlow AI</h3>

                <p className="project-subtitle">
                  AI-powered invoicing platform
                </p>

                <p className="project-description">
                  A platform designed to simplify freelance invoicing,
                  from managing clients and creating invoices to tracking
                  payments. It uses AI to turn work descriptions into
                  structured invoice items.
                </p>

                <div className="tech-list">
                  <span>React</span>
                  <span>FastAPI</span>
                  <span>Gemini</span>
                  <span>SQLite</span>
                  <span>PayPal</span>
                </div>

                <a
                  href="https://github.com/Gowri2007/FreelanceFlow-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub <span>↗</span>
                </a>
              </div>

              <div className="project-preview invoice-preview">
                <div className="preview-window">
                  <div className="window-bar">
                    <div className="window-dots">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>

                    <span>freelanceflow / dashboard</span>
                  </div>

                  <div className="invoice-content">
                    <div className="invoice-top">
                      <div>
                        <small>OVERVIEW</small>
                        <h4>Your workspace</h4>
                      </div>

                      <span className="mini-avatar">S</span>
                    </div>

                    <div className="invoice-stats">
                      <div>
                        <small>TOTAL INVOICED</small>
                        <strong>₹48,500</strong>
                      </div>

                      <div>
                        <small>PAID</small>
                        <strong>₹32,000</strong>
                      </div>
                    </div>

                    <div className="invoice-table">
                      <div>
                        <span>Recent invoices</span>
                        <span>View all ↗</span>
                      </div>

                      <p>
                        <i className="table-dot"></i>
                        Website design
                        <b>Paid</b>
                      </p>

                      <p>
                        <i className="table-dot"></i>
                        Content project
                        <b>Pending</b>
                      </p>

                      <p>
                        <i className="table-dot"></i>
                        UI consultation
                        <b>Paid</b>
                      </p>
                    </div>
                  </div>
                </div>

                <span className="preview-label">
                  A smarter way to manage invoices
                </span>
              </div>
            </article>

            {/* PROJECT TWO */}
            <article className="project-card project-two">
              <div className="project-info">
                <span className="project-number">
                  02 / FULL-STACK APPLICATION
                </span>

                <h3>StudentHub</h3>

                <p className="project-subtitle">
                  Campus event management system
                </p>

                <p className="project-description">
                  A web application for campus event scheduling and
                  student registrations, with authentication and
                  structured event data management.
                </p>

                <div className="tech-list">
                  <span>Python</span>
                  <span>Flask</span>
                  <span>MySQL</span>
                  <span>HTML</span>
                  <span>CSS</span>
                </div>

                <a
                  href="https://github.com/Gowri2007/StudentHub"
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub <span>↗</span>
                </a>
              </div>

              <div className="project-preview student-preview">
                <div className="student-window">
                  <div className="student-sidebar">
                    <div className="student-mark">S.</div>
                    <span className="sidebar-active">Overview</span>
                    <span>My events</span>
                    <span>Calendar</span>
                    <span>Profile</span>
                  </div>

                  <div className="student-main">
                    <small>STUDENT DASHBOARD</small>

                    <h4>
                      Find your next
                      <br />
                      campus experience.
                    </h4>

                    <div className="event-card">
                      <div className="event-art">
                        <span className="event-dot"></span>
                      </div>

                      <div>
                        <small>UPCOMING EVENT</small>
                        <b>Creative Connect</b>
                        <span>Campus · Registration open</span>
                      </div>
                    </div>

                    <div className="event-lines">
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                  </div>
                </div>

                <span className="preview-label">
                  Bringing campus events together
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* BEYOND SECTION */}
        <section className="beyond section-wrap section-space">
          <div className="section-heading">
            <p className="eyebrow">04 — OUTSIDE THE EDITOR</p>

            <h2>
              A little beyond
              <br />
              <span>the screen.</span>
            </h2>
          </div>

          <div className="beyond-content">
            <div className="beyond-mark">
              <span></span>
            </div>

            <div>
              <h3>Curiosity has more than one outlet.</h3>

              <p>
                Alongside technology, I enjoy communication and creative
                expression. Being a Radio Jockey at Radio Vishnu 90.4 has
                given me a space to connect with people and explore a
                different side of storytelling.
              </p>

              <span className="beyond-tag">
                RADIO · COMMUNICATION · CREATIVITY
              </span>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <p className="eyebrow">LET'S CONNECT</p>

            <div className="social-buttons">
              <a
                href="https://github.com/Gowri2007"
                target="_blank"
                rel="noreferrer"
                className="social-button"
              >
                GitHub <span>↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/gowri-grandhi-430351330"
                target="_blank"
                rel="noreferrer"
                className="social-button"
              >
                LinkedIn <span>↗</span>
              </a>

              <a
                href="mailto:gowrigrandhi2007@gmail.com"
                className="social-button"
              >
                Email <span>↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
