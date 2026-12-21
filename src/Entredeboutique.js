import React from 'react';

function EnteteBoutique(props) {
  return (
    <header style={{ backgroundColor: props.couleurFond, padding: '15px', textAlign: 'center', color: '#fff' }}>
      <h1>{props.nomBoutique}</h1>
      <p>{props.slogan}</p>
    </header>
  );
}

export default EnteteBoutique;