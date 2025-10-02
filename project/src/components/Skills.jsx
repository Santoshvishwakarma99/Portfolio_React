import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiNodedotjs,
  SiVite,
  SiFigma,
  SiRedux
} from 'react-icons/si';

const Skills = () => {
  const skillsData = [
    { icon: <SiReact />, name: "React", level: 90 },
    { icon: <SiJavascript />, name: "JavaScript", level: 95 },
    { icon: <SiHtml5 />, name: "HTML5", level: 98 },
    { icon: <SiCss3 />, name: "CSS3", level: 95 },
    { icon: <SiTailwindcss />, name: "Tailwind", level: 90 },
    { icon: <SiBootstrap />, name: "Bootstrap", level: 88 },
    { icon: <SiRedux />, name: "Redux", level: 80 },
    { icon: <SiGit />, name: "Git", level: 90 },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Technologies I work with</p>
        </div>

        <div className="row mt-5">
          {skillsData.map((skill, index) => (
            <div
              key={index}
              className="col-lg-3 col-md-4 col-sm-6 mb-4"
              data-aos="zoom-in"
              data-aos-delay={index * 50}
            >
              <div className="skill-card">
                <div className="skill-icon-3d">
                  {skill.icon}
                </div>
                <h5 className="skill-name">{skill.name}</h5>
                <div className="skill-progress">
                  <div
                    className="skill-progress-bar"
                    style={{ width: `${skill.level}%` }}
                    data-aos="slide-right"
                    data-aos-delay={index * 50 + 200}
                  >
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
