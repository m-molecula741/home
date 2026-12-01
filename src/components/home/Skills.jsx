import React from "react";
import { Jumbotron } from "./migration";

const Skills = ({ heading, groups }) => {
  return (
    <Jumbotron id="skills" className="m-0">
      <h2 className="display-4 mb-5 text-center">{heading}</h2>
      <div className="skill-groups">
        {groups.map((group) => (
          <section key={group.title}>
            <h3 className="h5 mb-3">{group.title}</h3>
            <div className="mb-4">
              {group.items.map((item) => (
                <span className="skill-chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Jumbotron>
  );
};

export default Skills;
