import React from "react";
import "./css/Course.css";
function Course({ course }) {
  const { id, title, description, price, link, image } = course;
  return (
    <div className="course">
      <img src={image} alt="" height={250} />
      <div className="course-content">
        <h2>{title}</h2>
        <p>{description}</p>
        <div>
          <span>{price} TL</span>
        </div>
        <a href={link}>Detay İçin Tıklayın...</a>
      </div>
    </div>
  );
}

export default Course;
