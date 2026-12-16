import { useMemo, useState } from "react";
import { useGetStudiesQuery } from "../../store/clinicalTrialsApi";
import { mapStudyToMedication } from "../../utils/studies";
import DocumentationCard from "./DocumentationCard";
import "./DocumentationPage.css";

export default function DocumentationPage() {
  const { data, isLoading, error } = useGetStudiesQuery();
  const [search, setSearch] = useState("");

  const medications = useMemo(
    () => (data ?? []).map(mapStudyToMedication),
    [data],
  );

  const filteredMedications = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return medications;

    return medications.filter((medication) =>
      medication.name?.toLowerCase().startsWith(query),
    );
  }, [medications, search]);

  const isEmptyResult = !isLoading && !error && filteredMedications.length === 0;

  return (
    <div className="documentation">
      <h1 className="documentation__heading">Medications documentation</h1>

      <input
        className="documentation__search"
        type="search"
        aria-label="Search medications by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by medication name..."
      />

      {isLoading && <p className="documentation__status">Loading...</p>}
      {error && (
        <p className="documentation__status">Failed to load data.</p>
      )}
      {isEmptyResult && (
        <p className="documentation__status">No medications found.</p>
      )}

      {!isLoading && !error && filteredMedications.length > 0 && (
        <ul className="documentation__list">
          {filteredMedications.map((medication) => (
            <li key={medication.id}>
              <DocumentationCard medication={medication} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
