import React from "react";
import Container from "react-bootstrap/Container";
import { Jumbotron } from "./migration";

const MainBody = React.forwardRef(
  ({ gradient, title, role, tagline, photo, links }, ref) => {
    return (
      <Jumbotron
        fluid
        id="home"
        style={{
          background: `linear-gradient(136deg,${gradient})`,
          backgroundSize: "1200% 1200%",
        }}
        className="title bg-transparent bgstyle text-light min-vh-100 d-flex align-content-center align-items-center flex-wrap m-0"
      >
        <div id="stars"></div>
        <Container className="text-center">
          <h1 ref={ref} className="display-3 mb-2">
            {title}
          </h1>
          <p className="lead mb-1">{role}</p>
          <p className="mb-0">{tagline}</p>
          <img className="hero-photo" src={photo} alt={title} />
          <div className="hero-links">
            {links.map((link) => {
              const external = link.url.startsWith("http");
              return (
                <a
                  key={link.label}
                  className="hero-link"
                  href={link.url}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <i className={`${link.icon} me-2`} aria-hidden="true" />
                  {link.label}
                </a>
              );
            })}
          </div>
          <a className="hero-more" href="#aboutme">
            Дальше
          </a>
        </Container>
      </Jumbotron>
    );
  }
);

export default MainBody;
