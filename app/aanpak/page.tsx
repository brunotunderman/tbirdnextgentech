import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Onze aanpak",
  description:
    "Ontdek de aanpak van Tbird NextGenTech: van discover en design naar build, validatie en een duurzaam partnership.",
};

const approachSteps = [
  {
    number: "01",
    index: "DISCOVER",
    title: "Ontdekken",
    subtitle: "Begrijpen wat er toe doet.",
    text: "Samen brengen we jouw organisatie, uitdagingen, ambities en gewenste bedrijfsresultaten in kaart. We beginnen niet bij technologie, maar bij de waarde die we willen realiseren.",
  },
  {
    number: "02",
    index: "DESIGN",
    title: "Maak een plan",
    subtitle: "Werk van ambitie naar mogelijkheden.",
    text: "We vertalen jouw behoeften naar een passende functionele oplossing en een veilige, schaalbare softwarearchitectuur. We richten ons op wat daadwerkelijk nodig is, zonder onnodige complexiteit.",
  },
  {
    number: "03",
    index: "BUILD",
    title: "Bouw het maar",
    subtitle: "Bouw slimmer, lever sneller.",
    text: "Met moderne technologie, herbruikbare softwarecomponenten en AI-ondersteunde ontwikkeling realiseren we de applicatie. Dankzij korte communicatielijnen en regelmatige afstemming houden we de ontwikkeling transparant en doelgericht.",
  },
  {
    number: "04",
    index: "VALIDATE",
    title: "Controleer en valideer",
    subtitle: "Bewijs het maar.",
    text: "Samen toetsen we de functionaliteit, gebruikservaring en gerealiseerde bedrijfswaarde. We luisteren naar feedback, verbeteren waar nodig en zorgen dat de applicatie aansluit op de dagelijkse praktijk van jouw organisatie.",
  },
  {
    number: "05",
    index: "PARTNER",
    title: "Vertrouwen op elkaar",
    subtitle: "Samen groeien.",
    text: "Onze samenwerking stopt niet wanneer de applicatie live gaat. We nemen verantwoordelijkheid voor het technische beheer, onderhoud, beveiliging en verdere ontwikkeling.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <section className="page-hero approach-hero">
        <div aria-hidden="true" className="hero-grid" />
        <div className="container page-hero-content">
          <span className="eyebrow"><span className="status-dot" /> ONZE AANPAK</span>
          <h1>
            Van idee 
            <br />
            <span>naar waarde.</span>
          </h1>
          <p>
            Van een goed idee naar software die daadwerkelijk waarde toevoegt.
            Bij Tbird NextGenTech geloven we dat succesvolle softwareontwikkeling begint bij het begrijpen
            van jouw organisatie. Geen ingewikkelde ontwikkeltrajecten, onnodige functionaliteiten of
            traditionele uurtje-factuurtjeconstructies, maar een transparante samenwerking waarin
            bedrijfswaarde centraal staat.
          </p>
          <div className="page-hero-meta">
            <span>ONZE AANPAK BESTAAT UIT VIJF STAPPEN</span>
            <span aria-hidden="true">✳</span>
            <span>TBIRD NEXTGENTECH BV</span>
          </div>
        </div>
      </section>

      <section className="approach-steps section-pad">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow eyebrow-dark">VAN IDEAAL NAAR IMPACT</span>
              <h2 className="section-title">
                Onze aanpak
                <br />
                <span>in vijf stappen</span>
              </h2>
            </div>
          </div>
          <div className="approach-list">
            {approachSteps.map((step) => (
              <article className="approach-step" key={step.number}>
                <span className="approach-number">{step.number}</span>
                <div className="approach-step-title">
                  <span>{step.index}</span>
                  <h3>{step.title}</h3>
                </div>
                <div className="approach-step-copy">
                  <strong>{step.subtitle}</strong>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="container intro-layout">
          <div>
            <span className="eyebrow eyebrow-dark">VALUE-BASED PARTNERSHIP</span>
            <h2 className="section-title">
              Gezamenlijke ambitie.
              <br />
              <span>Afgestemde belangen.</span>
            </h2>
          </div>
          <div className="intro-text">
            <p>
              Wij geloven dat een gezonde samenwerking ontstaat wanneer klant en technologiepartner
              hetzelfde belang hebben.
            </p>
            <p>
              Ons verdienmodel beloont efficiëntie, innovatie en toegevoegde waarde. Samen bepalen we
              welke investering past bij de waarde die onze software voor jouw organisatie vertegenwoordigt.
            </p>
            <p>
              Geen traditionele urenfacturatie. Geen onnodige complexiteit. Wel transparantie, vertrouwen
              en gezamenlijke ambitie.
            </p>
            <p><strong>We price value, not hours.</strong></p>
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-layout">
          <div>
            <span className="eyebrow eyebrow-dark">LET&apos;S BUILD WHAT&apos;S NEXT</span>
            <h2 className="section-title">
              Jouw ambitie.
              <br />
              Gezamenlijke <span>waarde creatie.</span>
            </h2>
          </div>
          <div className="closing-action">
            <p>
              Of het nu gaat om een nieuw digitaal product, een slimmer bedrijfsproces of het vernieuwen
              van een bestaande applicatie: samen maken we de stap van idee naar impact.
            </p>
            <Link className="button button-primary" href="/contact">
              Laten we kennismaken <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
