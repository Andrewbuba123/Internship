import { useMemo } from "react";
import { useLocation, useParams } from "react-router-dom";
import { useGetStudyByIdQuery } from "../../store/clinicalTrialsApi";
import { mapStudyToDetails } from "../../utils/studies";
import MedicationDetails from "./MedicationDetails";

const DEFAULT_BACK_PATH = "/documentation";

function getBackPath(locationState) {
  const from = locationState?.from;
  return typeof from === "string" && from.startsWith("/")
    ? from
    : DEFAULT_BACK_PATH;
}

export default function MedicationPage() {
  const { id } = useParams();
  const location = useLocation();
  const backPath = getBackPath(location.state);
  const { data, isLoading, error } = useGetStudyByIdQuery(id, {
    skip: !id,
  });

  const details = useMemo(
    () => (data ? mapStudyToDetails(data) : null),
    [data],
  );

  if (isLoading) return <p className="documentation-page__status">Loading...</p>;
  if (error) {
    return <p className="documentation-page__status">Failed to load data.</p>;
  }
  if (!details) return null;

  return <MedicationDetails details={details} backTo={backPath} />;
}
