import Medication from "../Medication/Medication";
import "./MedicationList.css";
import { useEffect, useState } from "react";

const URL_STUDIES =
  "https://clinicaltrials.gov/api/v2/studies?pageSize=100&query.intr=drug";

const DATE_OPTIONS = { month: "short", day: "numeric", year: "numeric" };
const MONTH_OPTIONS = { month: "short", year: "numeric" };

function formatStudyDate(dateString) {
  if (!dateString) {
    return "—";
  }

  const [year, month, day] = dateString.split("-").map(Number);
  if (!month) {
    return String(year);
  }
  if (!day) {
    return new Date(year, month - 1).toLocaleDateString("en-US", MONTH_OPTIONS);
  }
  return new Date(year, month - 1, day).toLocaleDateString(
    "en-US",
    DATE_OPTIONS,
  );
}

export default function MedicationList() {
  const [medications, setMedications] = useState([]);
  const [showingAll, setShowingAll] = useState(false);

  const PHASE_NUMBERS = { PHASE1: 1, PHASE2: 2, PHASE3: 3, PHASE4: 4 };
  const TOTAL_PHASES = 4;
  const INITIAL_VISIBLE_COUNT = 10;

  const visibleMedications = showingAll
    ? medications
    : medications.slice(0, INITIAL_VISIBLE_COUNT);

  function getCurrentPhase(phases) {
    return Math.max(0, ...phases.map((phase) => PHASE_NUMBERS[phase] ?? 0));
  }

  function mapStudyToMedication(study) {
    const section = study.protocolSection;
    const phases = section.designModule?.phases ?? [];
    const currentPhase = getCurrentPhase(phases);

    return {
      id: section.identificationModule.nctId,
      name:
        section.armsInterventionsModule?.interventions?.[0]?.name ??
        section.identificationModule.briefTitle,
      location: section.sponsorCollaboratorsModule.leadSponsor.name,
      startDate: formatStudyDate(section.statusModule.startDateStruct?.date),
      endDate: formatStudyDate(section.statusModule.completionDateStruct?.date),
      isSuccessful: section.statusModule.overallStatus === "COMPLETED",
      process: { current: currentPhase, total: TOTAL_PHASES },
      statusSegments: Array.from({ length: TOTAL_PHASES }, (_, index) => ({
        color: index < currentPhase ? "green" : "orange",
        length: 1,
      })),
    };
  }

  useEffect(() => {
    async function loadStudies() {
      try {
        const responce = await fetch(URL_STUDIES);
        if (!responce.ok) {
          throw new Error(`Ошибка сервера: ${responce.status}`);
        }

        const data = await responce.json();
        const studies = data.studies ?? [];
        setMedications(studies.map(mapStudyToMedication));
      } catch (err) {
        console.log(err);
      }
    }

    loadStudies();
  }, []);

  return (
    <div className="medication-list">
      <h2 className="medication-list__header">
        List of medications in development
      </h2>
      <span className="medication-list__text">
        Brief summary of testing processes
      </span>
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
    </div>
  );
}
