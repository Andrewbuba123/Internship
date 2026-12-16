import { memo } from "react";
import { Link } from "react-router-dom";
import "./ProcessRow.css";

const PROCESS_PAGE_PATH = "/process";

function getPercent(current, total) {
  if (!total) {
    return 0;
  }
  return Math.round((current / total) * 100);
}

function ProcessRow({ medication }) {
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
    <tr className="process-row">
      <td className="process-row__cell">
        <Link
          to={`/documentation/${id}`}
          state={{ from: PROCESS_PAGE_PATH }}
          className="process-row__name"
        >
          {name}
        </Link>
      </td>
      <td className="process-row__cell">{location}</td>
      <td className="process-row__cell">{startDate}</td>
      <td className="process-row__cell">{endDate}</td>
      <td className="process-row__cell">
        <span
          className={`process-row__badge process-row__badge--${badgeModifier}`}
          aria-label={isSuccessful ? "Successful reaction" : "Failed reaction"}
        >
          {isSuccessful ? "✓" : "✕"}
        </span>
      </td>
      <td className="process-row__cell">
        <div className="process-row__process">
          <span className="process-row__process-label">
            {`${processCount.current} / ${processCount.total}`}
          </span>
          <div className="process-row__process-track">
            <div className="process-row__process-bar" style={{ width: `${percent}%` }} />
          </div>
        </div>
      </td>
      <td className="process-row__cell">
        <div className="process-row__status">
          {statusSegments.map((segment, index) => (
            <span
              key={index}
              className={`process-row__segment process-row__segment--${segment.color}`}
              style={{ flexGrow: segment.length }}
            />
          ))}
        </div>
      </td>
    </tr>
  );
}

export default memo(ProcessRow);
