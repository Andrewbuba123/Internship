import { Link } from "react-router-dom";

export default function HomeCard({ title, text, navigation }) {
  return (
    <div className="home-page__el">
      <Link to={`/${navigation}`} >
        <h2 className="home-page__heading">{title}</h2>
        <p className="home-page__text">{text}</p>
      </Link>
    </div>
  );
}
