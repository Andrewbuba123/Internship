import "./HomeHero.css";

export default function HomeHero() {
  return (
    <section className="home-hero">
      <p className="home-hero__eyebrow">Welcome</p>
      <h1 className="home-hero__title">Pharmaceutical company</h1>
      <p className="home-hero__text">
        We follow medications that are being tested: their phases, timelines,
        results and documentation. The data comes from ClinicalTrials.gov, and
        the dashboard shows how the testing is going overall.
      </p>
    </section>
  );
}
