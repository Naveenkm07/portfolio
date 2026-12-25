import React from 'react';
import { Card } from './ui/card';
import {
  Code2,
  Database,
  Cloud,
  Wrench,
  TestTube,
  BookOpen,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import { useFinePointer } from '../hooks/use-fine-pointer';
import '../styles/skills.css';

const Skills = ({ isVisible }) => {
  const isFinePointer = useFinePointer();
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: <Code2 size={28} />,
      skills: ['Java', 'SQL'],
    },
    {
      category: 'Web & Backend',
      icon: <Code2 size={28} />,
      skills: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'REST APIs'],
    },
    {
      category: 'Databases',
      icon: <Database size={28} />,
      skills: ['MySQL', 'MongoDB', 'SQLite'],
    },
    {
      category: 'DevOps & Tools',
      icon: <Wrench size={28} />,
      skills: [
        'Git',
        'GitHub',
        'Jenkins',
        'Docker',
        'Kubernetes',
        'CI/CD',
        'Vercel',
      ],
    },
    {
      category: 'Testing',
      icon: <TestTube size={28} />,
      skills: ['Postman', 'Selenium WebDriver', 'pytest', 'REST API Testing'],
    },
    {
      category: 'Cloud & OS',
      icon: <Cloud size={28} />,
      skills: ['AWS', 'Azure', 'GCP', 'Linux', 'Windows'],
    },
    {
      category: 'Core Competencies',
      icon: <BookOpen size={28} />,
      skills: [
        'Data Structures',
        'OOP',
        'DBMS',
        'Operating Systems',
        'Computer Networks',
        'SDLC',
        'Agile',
        'Machine Learning',
      ],
    },
  ];

  return (
    <section id="skills" className={`skills ${isVisible ? 'visible' : ''}`}>
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">
            A comprehensive toolkit for building modern software solutions
          </p>
        </div>

        <motion.div 
          className="skills-grid"
          initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {skillCategories.map((category, index) => (
            <Tilt
              key={index}
              tiltEnable={isFinePointer}
              glareEnable={isFinePointer}
              glareMaxOpacity={0.15}
              glareColor="#ffffff"
              glarePosition="all"
              scale={isFinePointer ? 1.05 : 1}
              transitionSpeed={1500}
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              style={{ animationDelay: `${index * 0.1}s` }}
              className="skill-tilt-wrapper"
            >
              <Card className="skill-card h-full">
                <div className="skill-header">
                  <div className="skill-icon">{category.icon}</div>
                  <h3 className="skill-category">{category.category}</h3>
                </div>
                <div className="skill-list">
                  {category.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </Tilt>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
