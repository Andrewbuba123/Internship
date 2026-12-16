import { useState } from "react";
import { useMedications } from "../../hooks/useMedications";
import { getStatusMessage } from "../../utils/status";
import ProcessTable from "./ProcessTable";
import "./ProcessPage.css";

const INITIAL_VISIBLE_COUNT = 10;

export default function ProcessPage() {
  const { medications, isLoading, error } = useMedications();
  const [showingAll, setShowingAll] = useState(false);

  const statusMessage = getStatusMessage(isLoading, error, medications.length);
  const visibleMedications = showingAll
    ? medications
    : medications.slice(0, INITIAL_VISIBLE_COUNT);
  const canShowAll = !showingAll && medications.length > INITIAL_VISIBLE_COUNT;

  return (
    <div className="process-page">
      <h2 className="process-page__header">List of medications in development</h2>
      <span className="process-page__text">Brief summary of testing processes</span>
      {statusMessage ? (
        <p className="process-page__empty">{statusMessage}</p>
      ) : (
        <ProcessTable
          medications={visibleMedications}
          totalCount={medications.length}
          canShowAll={canShowAll}
          onShowAll={() => setShowingAll(true)}
        />
      )}
    </div>
  );
}
