// ProjectBox.js

import React from 'react';

function ProjectBox(props) {

  return (

    <div className="card project-card">

      <img
        src={props.image}
        alt={props.title}
        className="project-image"
      />

      <div className="project-content">

        <h3>{props.title}</h3>

        <p>{props.desc}</p>

        <a
          href={props.link}
          target="_blank"
          rel="noreferrer"
          className="btn primary"
        >
          View Project
        </a>

      </div>

    </div>

  );
}

export default ProjectBox;