import { Link } from "react-router-dom";
import { experiences } from "../data";
import "../styles/Pastexperience.scss";

const Pastexperience = () => {
  return (
    <section className="past-experiences-section reveal">
      <div className="past-exp__header">
        <span className="past-exp__eyebrow">Memories Made</span>

        <h2 className="past-exp__title">
          Past <em>Experiences</em>
        </h2>

        <p className="past-exp__subtitle">
          Every stay tells a story — here are some of our favourites
        </p>
      </div>

      <div className="experiences-grid">
        {experiences.map((experience) => (
          <Link
            key={experience.id}
            to={`/testimonials/${experience.id}`}
            className="experience-card-link"
          >
            <article className="experience-card">
              <div className="experience-image-container">
                <img
                  src={experience.image[0]}
                  alt={experience.name}
                  className="experience-image"
                  loading="lazy"
                />
              </div>

              <div className="experience-details">
                <h4 className="experience-name">
                  {experience.name}
                </h4>

                <p className="experience-location">
                  {experience.location}
                </p>

                <span className="exp-card__host">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>

                  {experience.host}
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Pastexperience;
