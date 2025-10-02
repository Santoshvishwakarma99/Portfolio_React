import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent! (Demo only)');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail size={28} />,
      title: "Email",
      value: "sv381739@gmail.com",
      link: "mailto:sv381739@gmail.com"
    },
    {
      icon: <Phone size={28} />,
      title: "Phone",
      value: "+91 9409972762",
      link: "tel:+9409972762"
    },
    {
      icon: <MapPin size={28} />,
      title: "Location",
      value: "Odhav, Ahmedabad, Gujarat 382415",
      link: ""
    }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="section-header" data-aos="fade-up">
          <h2 className="section-title">Get In Touch</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Let's work together on your next project</p>
        </div>

        <div className="row mt-5">
          <div className="col-lg-5 mb-4" data-aos="fade-right">
            <div className="contact-info-wrapper">
              <h3 className="contact-info-title">Let's talk about everything!</h3>
              <p className="contact-info-text">
                Don't hesitate to reach out. I'm always open to discussing new projects,
                creative ideas, or opportunities to be part of your visions.
              </p>

              <div className="contact-info-items">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.link}
                    className="contact-info-item"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <div className="contact-icon">
                      {item.icon}
                    </div>
                    <div className="contact-details">
                      <h5 className="contact-detail-title">{item.title}</h5>
                      <p className="contact-detail-value">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-7" data-aos="fade-left">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      className="form-control-custom"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6 mb-3">
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      className="form-control-custom"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="form-group mb-3">
                <input
                  type="text"
                  name="subject"
                  className="form-control-custom"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group mb-3">
                <textarea
                  name="message"
                  className="form-control-custom"
                  rows="6"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary-custom btn-send">
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
