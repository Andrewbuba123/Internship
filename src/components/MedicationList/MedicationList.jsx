import Medication from "../Medication/Medication";
import { medications } from "../../data/medications";
import "./MedicationList.css";

export default function MedicationList() {
  return (
    <div className="medication-list">
      <h2 className="medication-list__header">
        List of medications in development
      </h2>
      <span className="medication-list__text">
        Brief summary of testing processes
      </span>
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
          {medications.map((medication) => (
            <Medication key={medication.id} medication={medication} />
          ))}
        </tbody>
      </table>
      <footer className="medication-list__footer">
        <span>1 to 6 items of 6</span>
        <a href="#" className="medication-list__link">View all ›</a>
      </footer>
    </div>
  );
}
