import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Over ons",
  description:
    "Maak kennis met Tbird NextGenTech BV: een startup die veilige en schaalbare software toegankelijker maakt.",
};

const principles = [
  {
    index: "01 / VALUE-BASED PRICING",
    title: "Value-Based Pricing",
    text: "De bedrijfswaarde van software staat centraal, niet het aantal gewerkte uren.",
  },
  {
    index: "02 / AI",
    title: "AI-Powered Development",
    text: "We gebruiken AI om slimmer te ontwikkelen en meer aandacht te besteden aan wat daadwerkelijk waarde toevoegt.",
  },
  {
    index: "03 / SECURITY",
    title: "Security by Design",
    text: "We integreren beveiliging vanaf het eerste ontwerp in onze applicaties.",
  },
  {
    index: "04 / INNOVATIE",
    title: "Continuous Innovation",
    text: "Een applicatie is niet klaar wanneer deze live gaat. Ze ontwikkelt zich mee met de behoeften van de organisatie.",
  },
  {
    index: "05 / PARTNERSHIP",
    title: "Partnership by Design",
    text: "Wij geloven dat de beste resultaten ontstaan vanuit vertrouwen, transparantie en gedeelde ambities.",
  },
];

const team = [
  {
    name: "Bruno Tunderman",
    role: "Chief Executive Officer & Founder",
    image: "/team/bruno.png",
    imageWidth: 178,
    imageHeight: 225,
    bio: "Bruno brengt tientallen jaren ervaring in IT mee, met een loopbaan die teruggaat tot de late jaren tachtig en een lange periode bij SAP. Hij richt zich op technologie die klanten helpt vernieuwen en hun organisatie vooruitbrengt. Zijn achtergrond omvat daarnaast marketing en filosofie.",
    education:
      "NIMA-C · Master in Marketing Management Birmingham · Master in Philosophy VU Amsterdam",
  },
  {
    name: "Niels van Oostrum",
    role: "Chief Operating Officer",
    image: "/team/niels.png",
    imageWidth: 198,
    imageHeight: 227,
    bio: "Niels combineert een klantgerichte, ondernemende achtergrond met meer dan tien jaar ervaring in commerciële technologierollen, waaronder zes jaar bij SAP. Zijn werk raakt aan data, automatisering en AI, met aandacht voor oplossingen die betrouwbaar en prettig in gebruik zijn.",
    education: "Bachelor of Commerce · Hogeschool Leiden",
  },
  {
    name: "Thierry Tunderman",
    role: "Chief Revenue Officer",
    image: "/team/thierry.png",
    imageWidth: 400,
    imageHeight: 500,
    bio: "Thierry verbindt technologie met klantbehoeften en commerciële kansen. Vanuit zijn ervaring met klanten, salesteams en technologieproducten helpt hij complexe mogelijkheden vertalen naar duidelijke waarde. Hij richt zich op groei, partnerships en een sterke aansluiting op de markt.",
    education: "Bachelor in Science · Avans Hogeschool 's-Hertogenbosch",
  },
];

const architectureLayers = [
  {
    number: "01",
    name: "Presentatielaag",
    detail:
      "De interface toont informatie, formulieren en dashboards. Geen directe databaseverbinding.",
    tech: "NEXT.JS",
    className: "layer-presentation",
  },
  {
    number: "02",
    name: "Applicatielaag",
    detail:
      "API’s verwerken bedrijfsregels, authenticatie, autorisatie en gegevensvalidatie.",
    tech: "FASTAPI",
    className: "layer-application",
  },
  {
    number: "03",
    name: "Gegevenslaag",
    detail:
      "De database wordt alleen benaderd door geautoriseerde applicatiediensten.",
    tech: "POSTGRESQL",
    className: "layer-data",
  },
  {
    number: "04",
    name: "Beveiligingslaag",
    detail:
      "Zero Trust-connectiviteit helpt interne diensten af te schermen en verbindingen te beveiligen.",
    tech: "ZERO TRUST",
    className: "layer-security",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div aria-hidden="true" className="hero-grid" />
        <div className="container page-hero-content">
          <span className="eyebrow"><span className="status-dot" /> OVER TBIRD NEXTGENTECH</span>
          <h1>
            Wij geloven dat software bouwen
            <br />
            <span>beter kan.</span>
          </h1>
          <p>
            Wij zijn Tbird NextGenTech. Een technologieonderneming met een duidelijke overtuiging:
            softwareontwikkeling kan slimmer, sneller, toegankelijker en eerlijker.
            We combineren jarenlange ervaring in enterprise-technologie met de mogelijkheden van
            moderne softwarearchitectuur en artificial intelligence.
            Niet omdat technologie het doel is, maar omdat technologie organisaties vooruit moet helpen.
          </p>
          <div className="page-hero-meta">
            <span>MODERNE TECHNOLOGIE. CONCRETE WAARDE.</span>
            <span aria-hidden="true">✳</span>
            <span>TBIRD NEXTGENTECH BV</span>
          </div>
        </div>
      </section>

      <section className="about-intro section-pad">
        <div className="container about-intro-grid">
          <div className="about-statement">
            <span className="eyebrow eyebrow-dark">ONZE MISSIE</span>
            <h2 className="section-title">
              De traditionele softwaremarkt
              <br />
              <span>uitdagen.</span>
            </h2>
          </div>
          <div className="about-body">
            <p className="lead">
              Decennialang moesten organisaties kiezen tussen kostbare maatwerkontwikkeling en
              standaardsoftware die niet volledig aansloot op hun behoeften.
            </p>
            <p>
              Wij geloven dat die keuze niet langer vanzelfsprekend hoeft te zijn.
            </p>
            <p>
              AI-ondersteunde softwareontwikkeling en moderne architectuur maken het mogelijk om
              gerichte applicaties te ontwikkelen die aansluiten op de organisatie, in plaats van andersom.
            </p>
            <p>
              Onze missie is om die mogelijkheden beschikbaar te maken voor organisaties die willen vernieuwen.
            </p>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-layout">
          <div>
            <span className="eyebrow eyebrow-dark">ONZE FILOSOFIE</span>
            <h2 className="section-title">
              Als technologie verandert,
              <br />
              <span>moet het verdienmodel ook veranderen.</span>
            </h2>
          </div>
          <div className="intro-text">
            <p>
              Artificial intelligence verandert fundamenteel hoe software wordt ontwikkeld.
              Waarom zou de manier waarop software wordt geprijsd dan hetzelfde blijven?
            </p>
            <p>
              Wij geloven niet in een verdienmodel waarin meer ontwikkeluren automatisch meer omzet betekenen.
            </p>
            <p>
              Met ons value-based pricing model staat de toegevoegde waarde voor de klant centraal.
              We hebben daarmee een gezamenlijk belang: zo efficiënt mogelijk de best passende oplossing realiseren.
            </p>
            <p><strong>We price value, not hours.</strong></p>
          </div>
        </div>
      </section>

      <section className="team-section section-pad" id="team">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow eyebrow-dark">DE MENSEN ACHTER TBIRD</span>
              <h2 className="section-title">
                Ervaring ontmoet
                <br />
                <span>ondernemerschap.</span>
              </h2>
            </div>
            <p className="section-heading-note">
              Tbird NextGenTech brengt ervaring in technologie, commercie, operations en
              ondernemerschap samen. We delen dezelfde ambitie: moderne technologie vertalen
              naar concrete oplossingen die organisaties daadwerkelijk verder helpen.
            </p>
          </div>
          <div className="team-grid">
            {team.map((person) => (
              <article className="team-card" key={person.name}>
                <div className="team-portrait">
                  <Image
                    alt={`Portret van ${person.name}`}
                    className="team-photo-image"
                    height={person.imageHeight}
                    src={person.image}
                    width={person.imageWidth}
                  />
              
                </div>
                <div className="team-card-copy">
                  <span className="team-role">{person.role}</span>
                  <h3>{person.name}</h3>
                  <p>{person.bio}</p>
                  <span className="team-education">{person.education}</span>
                </div>
              </article>
            ))}
          </div>
          
        </div>
      </section>

      <section className="principles-section section-pad">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow eyebrow-dark">ONZE OVERTUIGINGEN</span>
              <h2 className="section-title">
                Vijf principes.
                <br />
                <span>Eén visie.</span>
              </h2>
            </div>
            <p className="section-heading-note">
              We geloven in korte lijnen, open communicatie en persoonlijke betrokkenheid.
              Onze klanten zijn geen projectnummers, maar partners met wie we samen iets willen bereiken.
            </p>
          </div>
          <div className="principle-list">
            {principles.map((principle) => (
              <article className="principle-row" key={principle.index}>
                <span className="principle-index">{principle.index}</span>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-architecture section-pad" id="architectuur">
        <div className="container about-architecture-grid">
          <div>
            <span className="eyebrow"><span className="status-dot" /> ARCHITECTUUR ALS FUNDAMENT</span>
            <h2 className="section-title">
              Vier lagen
              <br />
              <span>Eén samenhangend geheel</span>
            </h2>
            <p>
              In één van onze projecten, het EH Portaal-platform, is ook gekozen voor een gelaagde opzet waarin iedere laag een duidelijke rol heeft. Dat maakt het platform beter te onderhouden, veilig en ondersteunt gecontroleerde groei.
            </p>
            <a
              className="inline-link inline-link-light"
              href="https://ehportaal.nl/whitepaper"
              rel="noreferrer"
              target="_blank"
            >
              Lees het whitepaper van EH Portaal <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="architecture-diagram">
            <div className="diagram-topline">
              <span>GELAAGDE APPLICATIEARCHITECTUUR</span>
              <span><i /> VERBONDEN, NIET VERVLOCHTEN</span>
            </div>
            <div className="layer-stack">
              {architectureLayers.map((layer, index) => (
                <div className="layer-row-wrap" key={layer.number}>
                  <div className={`layer-row ${layer.className}`}>
                    <span className="layer-number">{layer.number}</span>
                    <span className="layer-main">
                      <strong>{layer.name}</strong>
                      <small>{layer.detail}</small>
                    </span>
                    <span className="layer-tech">{layer.tech}</span>
                    <span className="layer-check" aria-label="Onderdeel van de architectuur">✓</span>
                  </div>
                  {index < architectureLayers.length - 1 && (
                    <div aria-hidden="true" className="layer-connector"><span /></div>
                  )}
                </div>
              ))}
            </div>
            <div className="diagram-foot">
              <span>HELDERE GRENZEN</span>
              <span>AFGESCHERMDE DATA</span>
              <span>GERICHT OPSCHALEN</span>
            </div>
          </div>
        </div>
        <div className="container architecture-caveat">
          <span aria-hidden="true">i</span>
          <p>
            De genoemde architectuur beschrijft het EH Portaal-platform.
            Technische keuzes worden per toepassing afgestemd op de eisen en
            context van het project.
          </p>
        </div>
      </section>

      <section className="closing-section">
        <div className="container closing-layout">
          <div>
            <span className="eyebrow eyebrow-dark">DE VOLGENDE GENERATIE SOFTWARE</span>
            <h2 className="section-title">
              De toekomst
              <br />
              bouwen we <span>samen.</span>
            </h2>
          </div>
          <div className="closing-action">
            <p>
              Wij willen niet simpelweg een andere softwareleverancier zijn. We willen laten zien
              dat softwareontwikkeling fundamenteel anders georganiseerd kan worden.
              Slimmer. Eerlijker. Meer gericht op waarde.
            </p>
            <Link className="button button-primary" href="/contact">
              Maak kennis met Tbird <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
