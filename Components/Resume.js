import React from 'react';

function Resume() {

  return (

    <section id="resume">

      <h2 className="section-title">
        Resume
      </h2>

      <div className="card resume-card">

        <a
          href="/Resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn primary"
        >
          Download Resume
        </a>

      </div>

    </section>

  );
}

export default Resume;