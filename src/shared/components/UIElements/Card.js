import React from 'react';

import './Card.css';

const Card = props => {

  console.log("props===",props)
  return (
    <div className={`card ${props.className}`} style={props.style}>
      {props.children}
    </div>
  );
};

export default Card;
