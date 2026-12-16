import DocumentationCard from "./DocumentationCard";

export default function DocumentationList({ medications }) {
  return (
    <ul className="documentation-page__list">
      {medications.map((medication) => (
        <li key={medication.id}>
          <DocumentationCard medication={medication} />
        </li>
      ))}
    </ul>
  );
}
