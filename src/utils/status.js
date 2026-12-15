const ERROR_MESSAGE = "Failed to load data. Please try again later.";

export function getStatusMessage(isLoading, error, medicationCount) {
  if (isLoading) {
    return "Loading data...";
  }
  if (error) {
    return ERROR_MESSAGE;
  }
  if (medicationCount === 0) {
    return "No data";
  }
  return null;
}