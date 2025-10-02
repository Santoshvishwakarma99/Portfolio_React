import { Heart, ArrowUp } from 'lucide-react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h4 className="footer-brand">
              <span className="brand-bracket">{'<'}</span>
              Portfolio
              <span className="brand-bracket">{'/>'}</span>
            </h4>
            <p className="footer-description">
              Creating beautiful and functional web experiences.
              Let's build something amazing together.
            </p>
          </div>

          <div className="col-lg-4 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="col-lg-4 mb-4">
            <h5 className="footer-title">Connect</h5>
            <div className="footer-social">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                <Linkedin size={20} />
              </a>
              <a href="mailto:your.email@example.com" className="footer-social-link">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            Made with <Heart size={16} className="heart-icon" /> by Santosh Vishwakarma © 2025
          </p>
        </div>
      </div>

      <button className="scroll-to-top" onClick={scrollToTop}>
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
