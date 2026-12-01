import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import { experiences } from "../data";
import "../styles/Testimonials.scss";

const Testimonials = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const experience = experiences.find(
    (item) => item.id === Number(id)
  );

  const [mainImage, setMainImage] = useState(
    experience?.image?.[0] ?? ""
  );

  useEffect(() => {
    setMainImage(experience?.image?.[0] ?? "");
  }, [experience]);

  if (!experience) {
    return <div>Experience not found!</div>;
  }

  const otherImages = experience.image.slice(1);

  return (
    <div className="experience-testimonials">
      <section className="experience-detail">
        <button
          type="button"
          className="close-icon"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <CloseIcon />
        </button>

        <h2>{experience.name}</h2>

        <div className="image-gallery">
          <img
            src={mainImage}
            alt={`${experience.name} main`}
            className="main-image"
          />

          <div className="other-images">
            {otherImages.map((imgSrc, index) => (
              <img
                key={imgSrc}
                src={imgSrc}
                alt={`${experience.name} ${index + 1}`}
                className="other-image"
                loading="lazy"
                onClick={() => setMainImage(imgSrc)}
              />
            ))}
          </div>
        </div>

        <div className="details">
          <p className="hosted-name">
            <img src="/assets/host.png" alt="" />
            {experience.host}
          </p>

          <p className="experience-status">
            {experience.status}
          </p>

          <p>
            <strong>Location:</strong> {experience.location}
          </p>

          <p>
            <strong>Guests:</strong> {experience.details.guests}
          </p>

          <p>
            <strong>Bedroom:</strong> {experience.details.bedroom}
          </p>

          <p>
            <strong>Bed:</strong> {experience.details.bed}
          </p>

          <p>
            <strong>Bathroom:</strong> {experience.details.bathroom}
          </p>

          <h3>Description</h3>
          <p>{experience.description}</p>

          <h3>Highlights</h3>
          <ul>
            {experience.highlights.map((highlight, index) => (
              <li key={index}>{highlight}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="testimonials">
        <h3>What Guests Are Saying</h3>

        <div className="testimonial-cards">
          {experience.reviews.map((review, index) => (
            <article
              key={`${review.name}-${index}`}
              className="testimonial-card"
            >
              <div className="testimonial-header">
                <h3>{review.name}</h3>
                <p>{review.location}</p>
              </div>

              <div className="testimonial-rating">
                {Array.from({ length: review.rating }, (_, i) => (
                  <span key={i} className="star">
                    ★
                  </span>
                ))}

                {review.rating === 5 && (
                  <span className="rating-text">5.0</span>
                )}
              </div>

              <p className="testimonial-review">
                {review.review}
              </p>

              <p className="testimonial-date">
                {review.postedAgo}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
