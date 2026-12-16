import { Link } from "react-router-dom";
import "./Medication.css";

function getPercent(current, total) {
  if (!total) {
    return 0;
  }
  return Math.round((current / total) * 100);
}

export default function Medication({ medication }) {
  const {
    id,
    name,
    location,
    startDate,
    endDate,
    isSuccessful,
    process: processCount,
    statusSegments,
  } = medication;
  const percent = getPercent(processCount.current, processCount.total);
  const badgeModifier = isSuccessful ? "success" : "failure";

  return (
    <tr className="medication">
      <td className="medication__cell">
        <Link
          to={`/documentation/${id}`}
          state={{ from: "/process" }}
          className="medication__name"
        >
          {name}
        </Link>
      </td>
      <td className="medication__cell">{location}</td>
      <td className="medication__cell">{startDate}</td>
      <td className="medication__cell">{endDate}</td>
      <td className="medication__cell">
        <span
          className={`medication__badge medication__badge--${badgeModifier}`}
          aria-label={isSuccessful ? "Successful reaction" : "Failed reaction"}
        >
          {isSuccessful ? "✓" : "✕"}
        </span>
      </td>
      <td className="medication__cell">
        <div className="medication__process">
          <span className="medication__process-label">
            {`${processCount.current} / ${processCount.total}`}
          </span>
          <div className="medication__process-track">
            <div className="medication__process-bar" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </td>
      <td className="medication__cell">
        <div className="medication__status">
          {statusSegments.map((segment, index) => (
            <span
              key={index}
              className={`medication__segment medication__segment--${segment.color}`}
              style={{ flexGrow: segment.length }}
            />
          ))}
        </div>
      </td>
    </tr>
  );
}
