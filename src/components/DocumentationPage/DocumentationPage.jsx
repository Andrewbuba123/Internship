import { useMemo, useState } from "react";
import { useMedications } from "../../hooks/useMedications";
import { filterMedicationsByName } from "../../utils/medications";
import DocumentationList from "./DocumentationList";
import "./DocumentationPage.css";

function getListStatus(isLoading, error, visibleCount) {
  if (isLoading) return "Loading...";
  if (error) return "Failed to load data.";
  if (visibleCount === 0) return "No medications found.";
  return null;
}

export default function DocumentationPage() {
  const { medications, isLoading, error } = useMedications();
  const [search, setSearch] = useState("");

  const filteredMedications = useMemo(
    () => filterMedicationsByName(medications, search),
    [medications, search],
  );

  const listStatus = getListStatus(isLoading, error, filteredMedications.length);

  return (
    <div className="documentation-page">
      <h1 className="documentation-page__heading">Medications documentation</h1>

      <input
        className="documentation-page__search"
        type="search"
        aria-label="Search medications by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by medication name..."
      />

      {listStatus && <p className="documentation-page__status">{listStatus}</p>}

      {!listStatus && (
        <DocumentationList medications={filteredMedications} />
      )}
    </div>
  );
}
