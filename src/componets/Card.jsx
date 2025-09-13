import React from 'react'
import './Card.css'
const Card = ({collegename,fullname,year,course}) => {
  return (
    <div className="Card">
     <div className="container">
       <div className="Fname">{Fullname}</div>
       <div className="year">{Year}</div>
       <div className="course">{Course}</div>
    </div>
    </div>
  );
};

export default Card