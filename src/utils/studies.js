const PHASE_NUMBERS = { PHASE1: 1, PHASE2: 2, PHASE3: 3, PHASE4: 4 };
export const TOTAL_PHASES = 4;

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

export function getCurrentPhase(phases) {
  return Math.max(0, ...phases.map((phase) => PHASE_NUMBERS[phase] ?? 0));
}

const UNKNOWN_VALUE = "—";

function joinParts(parts) {
  const filled = parts.filter(Boolean);
  return filled.length > 0 ? filled.join(", ") : UNKNOWN_VALUE;
}

export function mapStudyToDetails(study) {
  const section = study.protocolSection;
  const location = section.contactsLocationsModule?.locations?.[0];
  const geoPoint = location?.geoPoint;

  return {
    id: section.identificationModule.nctId,
    title: section.identificationModule.briefTitle ?? UNKNOWN_VALUE,
    place: joinParts([location?.city, location?.state]),
    address: joinParts([
      location?.facility,
      location?.city,
      location?.state,
      location?.zip,
      location?.country,
    ]),
    startDate: formatStudyDate(section.statusModule?.startDateStruct?.date),
    endDate: formatStudyDate(section.statusModule?.completionDateStruct?.date),
    description: section.descriptionModule?.briefSummary ?? UNKNOWN_VALUE,
    manufacturer:
      section.sponsorCollaboratorsModule?.leadSponsor?.name ?? UNKNOWN_VALUE,
    coordinates: geoPoint
      ? { lat: geoPoint.lat, lon: geoPoint.lon }
      : null,
    tags: section.armsInterventionsModule?.interventions?.map(
      (intervention) => intervention.name,
    ) ?? [],
  };
}

export function mapStudyToMedication(study) {
  const section = study.protocolSection;
  const phases = section.designModule?.phases ?? [];
  const currentPhase = getCurrentPhase(phases);

  return {
    id: section.identificationModule?.nctId,
    name:
      section.armsInterventionsModule?.interventions?.[0]?.name ??
      section.identificationModule?.briefTitle ??
      UNKNOWN_VALUE,
    location:
      section.sponsorCollaboratorsModule?.leadSponsor?.name ?? UNKNOWN_VALUE,
    startDate: formatStudyDate(section.statusModule?.startDateStruct?.date),
    endDate: formatStudyDate(section.statusModule?.completionDateStruct?.date),
    isSuccessful: section.statusModule?.overallStatus === "COMPLETED",
    process: { current: currentPhase, total: TOTAL_PHASES },
    statusSegments: Array.from({ length: TOTAL_PHASES }, (_, index) => ({
      color: index < currentPhase ? "green" : "orange",
      length: 1,
    })),
  };
}
