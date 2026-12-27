
import { useState } from "react";
import "./FeatureCard.css";

export function FeatureCard({ icon, title, description, details, benefits }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={`feature-card ${expanded ? "expanded" : ""}`}>

      <div className="feature-icon">
        <i className={`bi ${icon}`}></i>
      </div>

      <h3>{title}</h3>

      <p className="feature-description">
        {description}
      </p>

      {expanded && (
        <div className="feature-details">
          <p>{details}</p>

          <ul>
            {benefits.map((benefit, index) => (
              <li key={index}>
                <i className="bi bi-check-circle-fill"></i>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        className="feature-button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {expanded ? "Ver menos" : "Conhecer recurso"}

        <i className={`bi ${expanded ? "bi-arrow-up" : "bi-arrow-right"}`}></i>
      </button>

    </article>
  );
}
