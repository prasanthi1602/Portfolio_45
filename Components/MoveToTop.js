import React, { useEffect, useState } from 'react';

function MoveToTop() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {

    window.addEventListener('scroll', () => {

      if(window.scrollY > 300){
        setVisible(true);
      } else {
        setVisible(false);
      }

    });

  }, []);

  const scrollTop = () => {

    window.scrollTo({
      top:0,
      behavior:'smooth'
    });

  };

  return (

    visible && (

      <button
        className="top-btn"
        onClick={scrollTop}
      >
        ↑
      </button>

    )

  );
}

export default MoveToTop;