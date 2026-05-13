import React from 'react';

function Skills() {

  return (

    <section id="skills">

      <h2 className="section-title">
        Skills
      </h2>

      <div className="cards">

        <div className="card">
          <h3>Frontend</h3>
          <p>HTML, CSS, JavaScript, ReactJS</p>
        </div>

        <div className="card">
          <h3>Backend</h3>
          <p>PHP, Java</p>
        </div>

        <div className="card">
          <h3>Database</h3>
          <p>MySQL</p>
        </div>

        <div className="card">
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code, Figma</p>
        </div>

      </div>

    </section>

  );
}

export default Skills;