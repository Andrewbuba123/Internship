import { Link } from "react-router-dom";

export default function HomeCard({ title, text, navigation }) {
  return (
    <div className="homepage__el">
      <Link to={`/${navigation}`} >
        <h2 className="homepage__heading">{title}</h2>
        <p className="homepage__text">{text}</p>
      </Link>
    </div>
  );
}
