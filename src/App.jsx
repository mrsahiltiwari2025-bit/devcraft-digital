import { useEffect, useState } from "react";
import { Sun, Moon, ArrowUpRight, ArrowRight, Menu, X } from "lucide-react";

import "./App.css";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Fast, responsive websites that help businesses establish a professional online presence.",
  },
  {
    number: "02",
    title: "Web Applications",
    description:
      "Custom React and MERN applications designed around your business requirements.",
  },
  {
    number: "03",
    title: "Website Maintenance",
    description:
      "Ongoing updates, performance improvements and technical support for your website.",
  },
];

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("devcraft-theme") || "light",
  );

  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("devcraft-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  return (
    <div className="app">
      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="brand">
            <span className="brand-mark">D</span>
            <span>DevCraft Digital</span>
          </a>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>

            <a href="#work" onClick={() => setMenuOpen(false)}>
              Work
            </a>

            <a href="#pricing" onClick={() => setMenuOpen(false)}>
              Pricing
            </a>

            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${
                theme === "light" ? "dark" : "light"
              } mode`}
            >
              {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
            </button>

            <a href="#contact" className="nav-cta">
              Let's talk <ArrowUpRight size={16} />
            </a>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <h1>
            Affordable websites
            <br />
            for growing businesses.
          </h1>

          <p className="hero-description">
            DevCraft Digital builds fast, responsive and professional websites
            for small businesses, startups and independent brands. Get your
            business online with simple, reliable and affordable web solutions.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-button">
              Start a project <ArrowRight size={18} />
            </a>

            <a href="#work" className="text-button">
              Explore our work <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-footer">
            <span>Web development</span>
            <span className="separator">/</span>
            <span>Full stack</span>
            <span className="separator">/</span>
            <span>Digital solutions</span>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">01 / Services</span>
              <h2>What we do</h2>
            </div>

            <div className="service-list">
              {services.map((service) => (
                <article className="service-item" key={service.number}>
                  <span className="service-number">{service.number}</span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <ArrowUpRight className="service-arrow" size={20} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="work">
          <span className="section-label">02 / Portfolio</span>
          <h2>Selected work</h2>

          <p className="section-description">
            A selection of projects we've built.
          </p>

          <article className="project-card">
            <div className="project-preview">
              <img
                src="/cloudpulse-dashboard.png"
                alt="CloudPulse analytics dashboard"
                className="project-image"
              />
            </div>

            <div className="project-info">
              <h3>CloudPulse Dashboard</h3>

              <p>
                A responsive dashboard for viewing analytics and visualizing
                data in one place.
              </p>

              <div className="project-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

              <div className="project-links">
                <a
                  href="https://cloudpulse-dashboard-brown.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-button"
                >
                  Live Demo ↗
                </a>

                <a
                  href="https://github.com/mrsahiltiwari2025-bit/cloudpulse-dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="source-button"
                >
                  Source Code ↗
                </a>
              </div>
            </div>
          </article>
        </section>

        <section className="section container" id="pricing">
          <span className="section-label">03 / Pricing</span>
          <h2>Affordable packages</h2>

          <p className="section-description">
            Simple pricing for your next website.
          </p>

          <div className="pricing-grid">
            {[
              {
                name: "Landing Page",
                price: "₹1,500",
                features: [
                  "Single page website",
                  "Mobile responsive",
                  "Contact section",
                  "Free deployment",
                ],
              },
              {
                name: "Personal Portfolio",
                price: "₹2,000",
                features: [
                  "Personal portfolio website",
                  "Projects showcase",
                  "Resume section",
                  "Mobile responsive",
                ],
              },
              {
                name: "Business Website",
                price: "₹3,500",
                features: [
                  "Up to 3 pages",
                  "Business services section",
                  "Contact form",
                  "Mobile responsive",
                ],
              },
            ].map((plan) => (
              <article className="pricing-card" key={plan.name}>
                <h3>{plan.name}</h3>

                <div className="pricing-price">{plan.price}</div>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="primary-button"
                  onClick={() => setSelectedPlan(plan.name)}
                >
                  Get Started <ArrowRight size={18} />
                </a>
              </article>
            ))}
          </div>

          <p className="section-description">
            Starting prices. Domain and additional features are quoted
            separately.
          </p>
        </section>

        <section className="process-section" id="process">
          <div className="section-container">
            <p className="section-label">OUR PROCESS</p>

            <h2>From idea to launch.</h2>

            <p className="process-intro">
              A simple, transparent process to turn your business idea into a
              digital product.
            </p>

            <div className="process-grid">
              {[
                {
                  number: "01",
                  title: "Discovery",
                  desc: "We understand your business, goals and requirements.",
                },
                {
                  number: "02",
                  title: "Planning",
                  desc: "We define the structure, features and project roadmap.",
                },
                {
                  number: "03",
                  title: "Development",
                  desc: "We build, test and refine your digital product.",
                },
                {
                  number: "04",
                  title: "Launch",
                  desc: "We deliver your project and help you get started.",
                },
              ].map((step) => (
                <div className="process-card" key={step.number}>
                  <span className="process-number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-container">
            <p className="section-label">CONTACT US</p>

            <h2>Have a project in mind?</h2>

            <p className="contact-intro">
              Tell us about your idea. Let's build something meaningful
              together.
            </p>

            <div className="contact-layout">
              <div className="contact-info">
                <h3>Let's connect</h3>

                <p>
                  Whether you need a website, web application, or custom digital
                  solution, we'd love to hear about your project.
                </p>

                <a href="mailto:mrsahiltiwari@gmail.com">
                  mrsahiltiwari@gmail.com
                </a>
              </div>

              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();

                  const data = new FormData(e.currentTarget);

                  const subject = encodeURIComponent(
                    `Project Enquiry - ${data.get("service")}`,
                  );

                  const body = encodeURIComponent(
                    `Name: ${data.get("name")}
Email: ${data.get("email")}
Service: ${data.get("service")}
Budget: ${data.get("budget")}

Project Details:
${data.get("message")}`,
                  );

                  window.location.href = `mailto:mrsahiltiwari@gmail.com?subject=${subject}&body=${body}`;
                }}
              >
                <input name="name" placeholder="Your Name" required />

                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                />

                <select
                  name="service"
                  required
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                >
                  <option value="" disabled>
                    Select Service
                  </option>
                  <option>Landing Page</option>
                  <option>Personal Portfolio</option>
                  <option>Business Website</option>
                  <option>Website Development</option>
                  <option>React Development</option>
                  <option>MERN Stack Development</option>
                  <option>Dashboard Development</option>
                  <option>Other</option>
                </select>

                <textarea
                  name="message"
                  placeholder="Tell us about your project..."
                  rows="5"
                  required
                />

                <select name="budget" required defaultValue="">
                  <option value="" disabled>
                    Select Budget
                  </option>
                  <option>Below ₹5,000</option>
                  <option>₹5,000 – ₹10,000</option>
                  <option>₹10,000 – ₹25,000</option>
                  <option>₹25,000 – ₹50,000</option>
                  <option>₹50,000+</option>
                </select>

                <button type="submit">Send Enquiry →</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <center>
          <div className="section-container">
            <div className="footer-grid">
              <div className="footer-brand">
                <h2>DevCraft Digital.</h2>
                <p>
                  Building modern websites and digital experiences for growing
                  businesses.
                </p>
              </div>

              <div className="footer-links">
                <h3>Quick Links</h3>
                <a href="#home">Home</a>
                <a href="#services">Services</a>
                <a href="#work">Our Work</a>
                <a href="#process">Our Process</a>
                <a href="#contact">Contact</a>
              </div>

              <div className="footer-links">
                <h3>Services</h3>
                <a href="#services">Web Development</a>
                <a href="#services">React Development</a>
                <a href="#services">MERN Stack</a>
                <a href="#services">Dashboard Development</a>
              </div>

              <div className="footer-links">
                <h3>Get in Touch</h3>
                <a href="mailto:mrsahiltiwari@gmail.com">Email Us</a>
                <a
                  href="https://github.com/mrsahiltiwari2025-bit"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="footer-bottom">
              <p>
                © {new Date().getFullYear()} DevCraft Digital. All rights
                reserved.
              </p>
              <p>Designed & Built by DevCraft Digital</p>
            </div>
          </div>
        </center>
      </footer>
    </div>
  );
}

export default App;
