import React, { useEffect, useRef, useState } from "react";

import {
  FaReact,
  FaJs,
  FaPython,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaUsers,
  FaComments,
  FaLightbulb,
  FaClock
} from "react-icons/fa";

const technicalSkills = [
  { name: "React.js", level: 65, icon: <FaReact /> },
  { name: "JavaScript", level: 70, icon: <FaJs /> },
  { name: "Python", level: 90, icon: <FaPython /> },
  { name: "Node.js", level: 70, icon: <FaNodeJs /> },
  { name: "HTML", level: 95, icon: <FaHtml5 /> },
  { name: "CSS", level: 90, icon: <FaCss3Alt /> },
];

const professionalSkills = [
  { name: "Communication", level: 70, icon: <FaComments /> },
  { name: "Teamwork", level: 88, icon: <FaUsers /> },
  { name: "Problem Solving", level: 90, icon: <FaLightbulb /> },
  { name: "Time Management", level: 80, icon: <FaClock /> },
];

const Skills = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(sectionRef.current);
  }, []);

  const renderSkills = (skills) =>
    skills.map((skill, index) => (
      <div className="skill-box" key={index}>
        <div className="skill-info">
          <div className="skill-name">
            <span className="icon">{skill.icon}</span>
            <span>{skill.name}</span>
          </div>
          <span>{visible ? skill.level + "%" : "0%"}</span>
        </div>

        <div className="skill-bar">
          <div
            className="skill-progress"
            style={{
              width: visible ? skill.level + "%" : "0%",
            }}
          ></div>
        </div>
      </div>
    ));

  return (
    <section className="skills" id="Skills" ref={sectionRef}>
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-wrapper">
        <div className="skills-section">
          <h3>Technical Skills</h3>
          {renderSkills(technicalSkills)}
        </div>

        <div className="skills-section">
          <h3>Professional Skills</h3>
          {renderSkills(professionalSkills)}
        </div>
      </div>
    </section>
  );
};

export default Skills;
