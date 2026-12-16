import HomeCard from "./HomeCard";
import HomeHero from "./HomeHero";
import "./HomePage.css";

const HOME_CARDS = [
  { id: "tables", title: "Tables", text: "Tables and diagrams with medications", navigation: "tables" },
  { id: "process", title: "Process", text: "Information about testing process", navigation: "process" },
  { id: "documentation", title: "Documentation", text: "Medication's documentation", navigation: "documentation" },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <HomeHero />
      <div className="home-page__cards">
        {HOME_CARDS.map((card) => (
          <HomeCard
            key={card.id}
            title={card.title}
            text={card.text}
            navigation={card.navigation}
          />
        ))}
      </div>
    </div>
  );
}
