import ProcessRow from "./ProcessRow";

const TABLE_HEADERS = [
  "Name",
  "Location",
  "Start Date",
  "End Date",
  "Success reaction",
  "Process",
  "Status",
];

export default function ProcessTable({
  medications,
  totalCount,
  canShowAll,
  onShowAll,
}) {
  return (
    <>
      <div className="process-table__wrapper">
        <table className="process-table__table">
          <thead className="process-table__header">
            <tr>
              {TABLE_HEADERS.map((header) => (
                <th key={header} className="process-table__th">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {medications.map((medication) => (
              <ProcessRow key={medication.id} medication={medication} />
            ))}
          </tbody>
        </table>
      </div>
      <footer className="process-table__footer">
        <span>
          1 to {medications.length} items of {totalCount}
        </span>
        {canShowAll && (
          <button
            type="button"
            className="process-table__link"
            onClick={onShowAll}
          >
            View all ›
          </button>
        )}
      </footer>
    </>
  );
}
