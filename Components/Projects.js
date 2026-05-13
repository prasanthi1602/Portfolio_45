// Projects.js

import React from 'react';

import ProjectBox from './ProjectBox';

import photo1 from '../images/photo1.png';
import portfolio from '../images/portfolio.webp';
import quizphoto from '../images/quizphoto.webp';

function Projects() {

  return (

    <section id="projects">

      <h2 className="section-title">
        Projects
      </h2>

      <div className="cards">

        <ProjectBox
          image={photo1}
          title="PG-Life"
          desc="Hostel accommodation platform for students."
          link="https://github.com/"
        />

        <ProjectBox
          image={portfolio}
          title="Portfolio Website"
          desc="Modern portfolio website using ReactJS."
          link="https://github.com/"
        />

        <ProjectBox
          image={quizphoto}
          title="Quiz App"
          desc="Interactive quiz app with score tracking."
          link="https://github.com/"
        />

      </div>

    </section>

  );
}

export default Projects;