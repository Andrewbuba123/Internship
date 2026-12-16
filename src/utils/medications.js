export function filterMedicationsByName(medications, search) {
  const query = search.trim().toLowerCase();
  if (!query) {
    return medications;
  }

  return medications.filter((medication) =>
    medication.name?.toLowerCase().startsWith(query),
  );
}
