import React from "react";
import ExperienceCard from "./ExperienceCard";
import { Jumbotron } from "./migration";

const Experience = ({ experiences }) => {
  return (
    <Jumbotron id="experience" className="m-0">
      <h2 className="display-4 mb-2 text-center">{experiences.heading}</h2>
      <p className="lead text-center text-muted mb-5">{experiences.summary}</p>
      {experiences.data.map((data) => (
        <ExperienceCard key={data.company} data={data} />
      ))}
    </Jumbotron>
  );
};

export default Experience;
