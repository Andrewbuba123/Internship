import { useGetStudiesQuery } from "../../store/clinicalTrialsApi";
import { getStatusMessage } from "../../utils/status";
import {
  formatStudyDate,
  mapStudyToMedication,
  getCurrentPhase,
} from "../../utils/studies";
import Medication from "../Medication/Medication";
import "./MedicationList.css";
import { useMemo, useState } from "react";

const INITIAL_VISIBLE_COUNT = 10;

export default function MedicationList() {
  const { data, isLoading, error } = useGetStudiesQuery();
  const medications = useMemo(
    () => (data ?? []).map(mapStudyToMedication),
    [data],
  );

  const [showingAll, setShowingAll] = useState(false);

  const statusMessage = getStatusMessage(isLoading, error, medications.length);

  const visibleMedications = showingAll
    ? medications
    : medications.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <div className="medication-list">
      <h2 className="medication-list__header">
        List of medications in development
      </h2>
      <span className="medication-list__text">
        Brief summary of testing processes
      </span>
      {statusMessage ? (
        <p className="medication-list__empty">{statusMessage}</p>
      ) : (
        <>
          <div className="medication-list__table-wrapper">
            <table className="medication-list__table">
              <thead>
                <tr>
                  <th className="medication-list__th">Name</th>
                  <th className="medication-list__th">Location</th>
                  <th className="medication-list__th">Start Date</th>
                  <th className="medication-list__th">End Date</th>
                  <th className="medication-list__th">Success reaction</th>
                  <th className="medication-list__th">Process</th>
                  <th className="medication-list__th">Status</th>
                </tr>
              </thead>
              <tbody>
                {visibleMedications.map((medication) => (
                  <Medication key={medication.id} medication={medication} />
                ))}
              </tbody>
            </table>
          </div>
          <footer className="medication-list__footer">
            <span>
              1 to {visibleMedications.length} items of {medications.length}
            </span>
            {!showingAll && medications.length > INITIAL_VISIBLE_COUNT && (
              <button
                type="button"
                className="medication-list__link"
                onClick={() => setShowingAll(true)}
              >
                View all ›
              </button>
            )}
          </footer>
        </>
      )}
    </div>
  );
}
