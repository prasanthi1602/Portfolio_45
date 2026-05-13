import React from 'react';
import { ReactTyped } from 'react-typed';

function TypedComponent() {

  return (

    <ReactTyped
      strings={[
        'Full Stack Developer',
        'React Developer',
        'AI Enthusiast'
      ]}
      typeSpeed={80}
      backSpeed={40}
      loop
    />

  );
}

export default TypedComponent;