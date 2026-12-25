import React from 'react';
import { Card } from './ui/card';
import { Briefcase, Award, ExternalLink, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import '../styles/experience.css';

const Experience = ({ isVisible }) => {
  const experiences = [
    {
      role: 'Solutions & Product Associate',
      company: 'PrivacyLedger',
      location: 'Greater Bengaluru Area · Hybrid',
      duration: 'Sep 2026 – Present',
      type: 'Internship · Current',
      achievements: [
        'Configured and managed Azure VMs for multi-tenant client POC staging environments with strict RBAC controls.',
        'Led regression testing and resolved bug lifecycles in Azure DevOps to accelerate weekly agile sprint releases.',
        'Conducted live product demonstrations for prospective enterprise clients, translating feedback into feature specs.',
        'Validated REST API endpoints and data integrity across staging setups to prevent production bottlenecks.',
        'Authored user guides and technical workflow documentation, shortening new client onboarding time significantly.',
      ],
      icon: <Briefcase size={20} />,
    },
    {
      role: 'AI/ML Intern',
      company: 'Ember Quest',
      duration: '4 Months',
      type: 'Internship',
      certificateLink: '/EmberQuest.jpg',
      achievements: [
        'Applied machine learning algorithms for real-world problem-solving and data analysis',
        'Gained hands-on experience in model development, training, and deployment workflows',
        'Collaborated using Git-based version control and Agile development practices',
      ],
      icon: <Award size={20} />,
    },
    {
      role: 'AI/ML Trainee',
      company: 'Crystallize Technologies',
      duration: '3 Months',
      type: 'Industry Training',
      certificateLink: '/Crystallize.jpg',
      achievements: [
        'Completed comprehensive AI/ML training covering advanced ML and deep learning concepts',
        'Worked on industry-relevant projects and best practices in software development',
        'Learned SDLC methodologies and professional development workflows',
      ],
      icon: <Award size={20} />,
    },
  ];

  return (
    <section
      id="experience"
      className={`experience ${isVisible ? 'visible' : ''}`}
    >
      <div className="experience-container">
        <div className="section-header">
          <h2 className="section-title">Experience & Training</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            Professional journey and industry exposure
          </p>
        </div>

        <div className="timeline-wrapper">
          <motion.div
            className="timeline-glowing-path"
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
          <div className="timeline">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="timeline-item"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="timeline-marker">
                  <div className="marker-icon">
                    <Briefcase size={20} />
                  </div>
                </div>

                <Card className="timeline-card">
                  <div className="timeline-header">
                    <div className="timeline-heading">
                      <h3 className="timeline-role">{exp.role}</h3>
                      <p className="timeline-company">{exp.company}</p>
                      {exp.location && (
                        <p className="timeline-location">
                          <MapPin size={14} aria-hidden="true" />
                          <span>{exp.location}</span>
                        </p>
                      )}
                    </div>
                    <div className="timeline-badge">
                      {exp.icon}
                      <span className="timeline-duration">{exp.duration}</span>
                      {exp.certificateLink && (
                        <a
                          href={exp.certificateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="certificate-link"
                          title="View Certificate"
                          aria-label={`View ${exp.company} certificate`}
                        >
                          <ExternalLink size={16} />
                        </a>
                      )}
                    </div>
                  </div>

                  <span className="timeline-type">{exp.type}</span>

                  <ul className="timeline-achievements">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
