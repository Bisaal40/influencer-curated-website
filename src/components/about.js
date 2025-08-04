import React from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaUsers, FaStar, FaHeart, FaInstagram, FaTwitter, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import '../styles/about.css'; 
import collection2 from "../images/featuredcollection2.jpg"


const About = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Bisal",
      role: "Backend Developer",
      bio: "Specialized in database management and server-side development."
    },
    {
      id: 2,
      name: "Hurma",
      role: "Frontend Developer", 
      bio: "Passionate about web development and user interface design."
    },
    {
      id: 3,
      name: "Arooba",
      role: "UI/UX Designer",
      bio: "Focused on creating user-friendly interfaces and improving user experience."
    },
  ];

  const stats = [
    { number: "3", label: "Team Members" },
    { number: "6 Months", label: "Development Time" },
    { number: "50+", label: "Features Implemented" },
    { number: "100%", label: "Dedication" }
  ];

  const values = [
    {
      icon: "🎯",
      title: "Learning First",
      description: "Every feature is implemented with a focus on learning new technologies and best practices."
    },
    {
      icon: "🤝",
      title: "Team Collaboration",
      description: "Working together to create a seamless e-commerce experience through effective teamwork."
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "Exploring modern web technologies and implementing creative solutions."
    },
    {
      icon: "🌍",
      title: "User Experience",
      description: "Building an intuitive platform that connects fashion enthusiasts with curated collections."
    }
  ];

  return (
    <div className="about-container">
      {/* Header */}
      <div className="about-header">
        <div className="header-content">
          <Link to="/" className="back-link">← Back to Home</Link>
          <h1>About InfluencerCurated</h1>
        </div>
      </div>

      {/* Hero Section */}
      <section className="about-heroo">
        <div className="container">
          <div className="hero-content">
            <div className="hero0-text">
              <h2>Our Project</h2>
              <p>
                InfluencerCurated is our final year university project developed as part of our 
                Computer Science curriculum. This platform demonstrates our skills in full-stack 
                web development, combining modern frontend technologies with robust backend systems.
              </p>
              <p>
                Our goal was to create a comprehensive e-commerce solution that bridges the gap 
                between social media influence and online shopping, while implementing industry 
                best practices in web development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <h2>Our Approach</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2>Meet Our Team</h2>
          <p className="team-subtitle">
            Computer Science students working together on this project
          </p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-bio">{member.bio}</p>
                  <div className="social-links">
                    <FaLinkedin />
                    <FaTwitter />
                    <FaEnvelope />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Project Objectives</h2>
              <p>
                To develop a fully functional e-commerce platform that demonstrates our 
                understanding of modern web development technologies, database management, 
                and user interface design principles.
              </p>
              <div className="mission-points">
                <div className="point">
                  <FaUsers className="point-icon" />
                  <div>
                    <h4>Technical Skills</h4>
                    <p>Implementing React, Node.js, and database integration</p>
                  </div>
                </div>
                <div className="point">
                  <FaStar className="point-icon" />
                  <div>
                    <h4>Best Practices</h4>
                    <p>Following industry standards for code quality and project structure</p>
                  </div>
                </div>
                <div className="point">
                  <FaHeart className="point-icon" />
                  <div>
                    <h4>User Experience</h4>
                    <p>Creating an intuitive and responsive user interface</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mission-image">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=600&fit=crop" 
                alt="Our Project Goals" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Explore Our Work</h2>
            <p>
              Check out the features we've implemented and see how we've brought together 
              fashion discovery and e-commerce in this university project.
            </p>
            <div className="cta-buttons">
              <Link to="/collections" className="btn-primary">
                View Collections
              </Link>
              <Link to="/signup" className="btn-secondary">
                Try the Platform
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2>Contact Us</h2>
          <div className="contact-info">
            <div className="contact-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p>team@influencercurated.com</p>
              </div>
            </div>
            <div className="contact-item">
              <FaInstagram className="contact-icon" />
              <div>
                <h4>Project Demo</h4>
                <p>Available upon request</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;