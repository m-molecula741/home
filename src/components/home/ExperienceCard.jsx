import React from "react";

const ExperienceCard = ({ data }) => {
  return (
    <article className="experience-card">
      <div className="experience-card__head">
        <div>
          <h3 className="h4 mb-1">{data.role}</h3>
          <p className="mb-0">
            {data.companyUrl ? (
              <a
                href={data.companyUrl}
                target="_blank"
                rel="noreferrer noopener"
              >
                {data.company}
              </a>
            ) : (
              data.company
            )}
            {data.place ? (
              <span className="text-muted"> · {data.place}</span>
            ) : null}
          </p>
        </div>
        <p className="experience-card__date mb-0">
          {data.date}
          <br />
          <span className="text-muted">{data.duration}</span>
        </p>
      </div>
      {data.summary && <p className="mt-3 mb-2">{data.summary}</p>}
      {data.projects && data.projects.length > 0 && (
        <ul className="experience-card__list">
          {data.projects.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <ul className="experience-card__list">
        {data.points.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {data.stack && (
        <p className="mt-3 mb-0">
          <span className="text-muted">Стек: </span>
          {data.stack}
        </p>
      )}
    </article>
  );
};

export default ExperienceCard;
