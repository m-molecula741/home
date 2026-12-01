import React from "react";
import { Jumbotron } from "./migration";

const AboutMe = ({ heading, paragraphs, facts }) => {
  return (
    <Jumbotron id="aboutme" className="m-0 bg-white">
      <h2 className="display-4 mb-4 text-center">{heading}</h2>
      {paragraphs.map((paragraph) => (
        <p className="lead" key={paragraph}>
          {paragraph}
        </p>
      ))}
      <div className="about-facts">
        {facts.map((fact) => (
          <div className="about-fact" key={fact.label}>
            <div className="about-fact__label">{fact.label}</div>
            <div>{fact.value}</div>
          </div>
        ))}
      </div>
    </Jumbotron>
  );
};

export default AboutMe;
