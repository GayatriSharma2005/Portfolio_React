import React from "react";
import "E:/Gayatri/Portfolio_react/portfolio/vite-project/src/About.css";
import aboutImg from "../assets/about.jpg";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-left">
        <div className="top-line"></div>
        <h1>ABOUT<span>.</span></h1>

        <h3>
          I'm passionate about innovation and driven by impact.
        </h3>

        <p>
          Hi, I’m <strong>Gayatri Sharma</strong> — a passionate Data Scientist, 
          Frontend Developer, and Full Stack Developer who enjoys transforming 
          ideas into meaningful and impactful digital solutions.
        </p>

        <p>
          I love building responsive and user-friendly web applications 
          while also exploring data to uncover insights and create smart, 
          efficient solutions for real-world problems.
        </p>

        <p>
          With strong skills in React, Python, and modern technologies, 
          I continuously strive to learn, grow, and build innovative 
          applications that make a positive difference.
        </p>
        
        <a href="/Gayatri_Sharma_Resume.pdf" target="_blank"> <button class="but">RESUME</button></a>
      </div>

      <div className="about-right">
        <img src={aboutImg} alt="About Me" />
      </div>
    </section>
  );
}

export default About;