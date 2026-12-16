import { memo } from "react";
import { Link } from "react-router-dom";
import "./DocumentationCard.css";

const NO_PHASE_LABEL = "Phase not specified";

function getProgressPercent(current, total) {
  if (!total) {
    return 0;
  }
  return Math.round((current / total) * 100);
}

function getPhaseLabel(current, total) {
  if (current <= 0) {
    return NO_PHASE_LABEL;
  }
  return `Phase ${current} of ${total}`;
}

function DocumentationCard({ medication }) {
  const { id, name, location, startDate, endDate, process } = medication;
  const percent = getProgressPercent(process.current, process.total);

  return (
    <Link to={`/documentation/${id}`} className="documentation-card">
      <div className="documentation-card__header">
        <h2 className="documentation-card__name">{name}</h2>
        <span className="documentation-card__phase">
          {getPhaseLabel(process.current, process.total)}
        </span>
      </div>

      <p className="documentation-card__location">{location}</p>

      <div
        className="documentation-card__progress"
        role="progressbar"
        aria-label="Testing progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="documentation-card__progress-bar"
          style={{ width: `${percent}%` }}
        />
      </div>

      <dl className="documentation-card__dates">
        <div className="documentation-card__date">
          <dt>Start</dt>
          <dd>{startDate}</dd>
        </div>
        <div className="documentation-card__date">
          <dt>End</dt>
          <dd>{endDate}</dd>
        </div>
      </dl>

      <span className="documentation-card__more">Details →</span>
    </Link>
  );
}

export default memo(DocumentationCard);
