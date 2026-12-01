import React from "react";

const GetInTouch = ({ heading, message, email, links }) => {
  return (
    <div id="contact">
      <h2 className="display-4 pb-3 text-center">{heading}</h2>
      <p className="lead text-center pb-2">{message}</p>
      <p className="lead text-center pb-3 mb-0">
        <a className="text-decoration-none" href={`mailto:${email}`}>
          {email}
        </a>
      </p>
      <div className="contact-links">
        {links.map((link) => {
          const external = link.url.startsWith("http");
          return (
            <a
              key={link.label}
              href={link.url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default GetInTouch;
