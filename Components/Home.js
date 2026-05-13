import React from 'react';
import TypedComponent from './Typed';
import Lottie from 'lottie-react';
import coder from '../LottieFiles/coder.json';

function Home() {

  return (

    <section className="home" id="home">

      <div className="home-content">

        <div className="tag">
          👋 Welcome To My Portfolio
        </div>

        <h1>
          Hi, I'm
          <span> Prasanthi Mondem</span>
        </h1>

        <h2 className="typing-text">
          <TypedComponent />
        </h2>

        <p>
          Passionate Full Stack Developer building responsive
          and scalable web applications using ReactJS,
          PHP, Java and MySQL.
        </p>

        <div className="buttons">

          <a
            href="#projects"
            className="btn primary"
          >
            View Projects
          </a>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn secondary"
          >
            Download Resume
          </a>

        </div>

        <div className="socials">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          <a href="mailto:prasanthimondem532@gmail.com">
            <i className="fas fa-envelope"></i>
          </a>

        </div>

      </div>

      <div className="home-image">

        <img
          src="/myphoto.jpeg"
          alt="Prasanthi"
        />

      </div>

      <div className="lottie-box">

        <Lottie animationData={coder} />

      </div>

    </section>

  );
}

export default Home;