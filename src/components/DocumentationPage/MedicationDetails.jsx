import { Link } from "react-router-dom";
import MedicationMap from "./MedicationMap";
import "./MedicationDetails.css";

export default function MedicationDetails({
  details,
  backTo = "/documentation",
}) {
  const {
    title,
    place,
    address,
    startDate,
    endDate,
    description,
    manufacturer,
    coordinates,
    tags,
  } = details;

  return (
    <div className="medication-details">
      <Link className="medication-details__back" to={backTo}>
        ← Back to list
      </Link>

      <div className="medication-details__layout">
        <main className="medication-details__main">
          <section className="medication-details__card">
            <h1 className="medication-details__title">{title}</h1>
            <p className="medication-details__subtitle">{place}</p>

            <div className="medication-details__facts">
              <div className="medication-details__fact">
                <h2 className="medication-details__fact-title">Location</h2>
                <p>{address}</p>
              </div>
              <div className="medication-details__fact">
                <h2 className="medication-details__fact-title">Date & Time</h2>
                <p>
                  {startDate} – {endDate}
                </p>
              </div>
            </div>

            <div className="medication-details__actions">
              <button
                type="button"
                className="medication-details__button medication-details__button--primary"
              >
                Start Process
              </button>
              <button
                type="button"
                className="medication-details__button medication-details__button--outline"
              >
                Add to Calendar
              </button>
            </div>
          </section>

          <section className="medication-details__section">
            <h2 className="medication-details__section-title">About this event</h2>
            <p className="medication-details__text">{description}</p>
          </section>
        </main>

        <aside className="medication-details__aside">
          <section className="medication-details__section">
            <h2 className="medication-details__section-title">Manufacturer</h2>
            <div className="medication-details__manufacturer">
              <span className="medication-details__manufacturer-logo" aria-hidden="true" />
              <span>{manufacturer}</span>
            </div>
          </section>

          <section className="medication-details__section">
            <h2 className="medication-details__section-title">Location</h2>
            <p className="medication-details__address">{address}</p>
            <MedicationMap coordinates={coordinates} address={address} />
          </section>

          <section className="medication-details__section">
            <h2 className="medication-details__section-title">Tags</h2>
            {tags.length > 0 ? (
              <ul className="medication-details__tags">
                {tags.map((tag) => (
                  <li key={tag} className="medication-details__tag">
                    {`#${tag}`}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="medication-details__muted">—</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
