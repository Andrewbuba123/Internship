import { useMemo } from "react";
import { useGetStudiesQuery } from "../store/clinicalTrialsApi";
import { mapStudyToMedication } from "../utils/studies";

export function useMedications() {
  const { data, isLoading, error } = useGetStudiesQuery();
  const medications = useMemo(
    () => (data ?? []).map(mapStudyToMedication),
    [data],
  );

  return { medications, isLoading, error };
}
