import React from "react";
import { Jumbotron } from "./migration";

const Education = ({ heading, items, courses }) => {
  return (
    <Jumbotron id="education" className="m-0 bg-white">
      <h2 className="display-4 mb-5 text-center">{heading}</h2>
      {items.map((item) => (
        <article
          className="education-card"
          key={`${item.year}-${item.program}`}
        >
          <div className="experience-card__head">
            <div>
              <h3 className="h4 mb-1">{item.school}</h3>
              <p className="mb-0">{item.place}</p>
            </div>
            <p className="experience-card__date mb-0">
              {item.year}
              <br />
              <span className="text-muted">{item.degree}</span>
            </p>
          </div>
          <p className="mt-3 mb-0">
            {item.faculty}. {item.program}.
          </p>
        </article>
      ))}
      {courses && courses.length > 0 && (
        <div className="mt-5">
          <h3 className="h3 mb-4">Повышение квалификации</h3>
          {courses.map((course) => (
            <article
              className="education-card"
              key={`${course.year}-${course.title}`}
            >
              <div className="experience-card__head">
                <div>
                  <h3 className="h5 mb-1">{course.title}</h3>
                  <p className="mb-0">{course.place}</p>
                </div>
                <p className="experience-card__date mb-0">{course.year}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </Jumbotron>
  );
};

export default Education;
