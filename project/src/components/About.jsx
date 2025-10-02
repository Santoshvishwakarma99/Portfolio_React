import { Code2, Palette, Zap, Smartphone } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Code2 size={40} />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code following best practices"
    },
    {
      icon: <Palette size={40} />,
      title: "Modern Design",
      description: "Creating stunning interfaces with attention to detail and user experience"
    },
    {
      icon: <Zap size={40} />,
      title: "Performance",
      description: "Optimizing applications for speed and delivering lightning-fast experiences"
    },
    {
      icon: <Smartphone size={40} />,
      title: "Responsive",
      description: "Building fully responsive applications that work perfectly on all devices"
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">About Me</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row mt-5">
          <div className="col-lg-6" data-aos="fade-right">
            <div className="about-content">
              <h3 className="about-subtitle">Passionate About Creating Digital Experiences</h3>
              <p className="about-text">
                I'm a frontend developer with a passion for creating beautiful, functional,
                and user-centered digital experiences. With expertise in modern web technologies,
                I bring ideas to life through code.
              </p>
              <p className="about-text">
                My approach combines technical excellence with creative problem-solving,
                ensuring every project not only meets requirements but exceeds expectations.
              </p>
              <div className="about-stats">
                <div className="stat-item" data-aos="zoom-in" data-aos-delay="100">
                  <h4 className="stat-number">3+</h4>
                  <p className="stat-label">Projects Completed</p>
                </div>
                <div className="stat-item" data-aos="zoom-in" data-aos-delay="200">
                  <h4 className="stat-number">1+</h4>
                  <p className="stat-label">Learning Years Experience</p>
                </div>
                <div className="stat-item" data-aos="zoom-in" data-aos-delay="300">
                  <h4 className="stat-number">10+</h4>
                  <p className="stat-label">Happy Clients</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="features-grid">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="feature-card"
                  data-aos="flip-left"
                  data-aos-delay={index * 100}
                >
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <h4 className="feature-title">{feature.title}</h4>
                  <p className="feature-description">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
