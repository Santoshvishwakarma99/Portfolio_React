import { useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import AOS from 'aos';

const Hero = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true
    });
  }, []);

  return (
    <section className="hero-section" id="home">
      <div className="container-fluid h-100">
        <div className="row h-100 align-items-center">
          <div className="col-lg-6 col-md-12 hero-left" data-aos="fade-right">
            <div className="hero-content">
              <div className="glitch-wrapper">
                <h1 className="hero-title glitch" data-text="Frontend Developer">
                  Frontend Developer
                </h1>
              </div>
              <h2 className="hero-name" data-aos="fade-up" data-aos-delay="200">
                Hi, I'm <span className="highlight">Santosh Vishwakarma</span>
              </h2>
              <p className="hero-description" data-aos="fade-up" data-aos-delay="400">
                Crafting beautiful, responsive, and user-friendly web experiences
                with modern technologies. Transforming ideas into elegant digital solutions.
              </p>
              <div className="hero-buttons" data-aos="fade-up" data-aos-delay="600">
                <a href="#projects" className="btn btn-primary-custom">
                  View My Work
                </a>
                <a href="#contact" className="btn btn-outline-custom">
                  Get In Touch
                </a>
              </div>
              <div className="social-links" data-aos="fade-up" data-aos-delay="800">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:your.email@example.com" className="social-icon">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-md-12 hero-right" data-aos="fade-left" data-aos-delay="200">
            <div className="hero-image-wrapper">
              <div className="floating-shape shape-1"></div>
              <div className="floating-shape shape-2"></div>
              <div className="floating-shape shape-3"></div>
              <div className="hero-image-container">
                <div className="image-border"></div>
                <img
                  src="profile.jpeg"
                  alt="Developer"
                  className="hero-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" data-aos="fade-up" data-aos-delay="1000">
        <a href="#about">
          <ArrowDown size={32} className="bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
