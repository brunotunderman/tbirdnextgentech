import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Van idee naar impact",
    text: "Met AI-ondersteunde ontwikkeling en herbruikbare technologie verkorten we de tijd tussen een goed idee en een werkende applicatie.",
  },
  {
    number: "02",
    title: "Veiligheid vanaf het eerste ontwerp",
    text: "Onze architectuur is ontworpen rondom beveiliging, gecontroleerde toegang en bescherming van gegevens. Veiligheid is geen toevoeging achteraf.",
  },
  {
    number: "03",
    title: "Software die met je meegroeit",
    text: "Dankzij onze modulaire architectuur kunnen applicaties worden aangepast en uitgebreid wanneer jouw organisatie daar behoefte aan heeft.",
  },
  {
    number: "04",
    title: "Een partner, geen urenleverancier",
    text: "Wij nemen verantwoordelijkheid voor technische beheer, onderhoud en verdere ontwikkeling van jouw applicatie.",
  },
];

const layers = [
  {
    number: "01",
    name: "Presentatie",
    tech: "Next.js",
    detail: "De gebruikerservaring en interface",
    className: "layer-presentation",
  },
  {
    number: "02",
    name: "Applicatie",
    tech: "FastAPI · Python",
    detail: "Bedrijfslogica, validatie en autorisatie",
    className: "layer-application",
  },
  {
    number: "03",
    name: "Gegevens",
    tech: "PostgreSQL",
    detail: "Betrouwbare opslag, integriteit en audit",
    className: "layer-data",
  },
  {
    number: "04",
    name: "Beveiliging",
    tech: "Zero Trust",
    detail: "Versleutelde verbindingen en afgeschermde diensten",
    className: "layer-security",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div aria-hidden="true" className="hero-grid" />
        <div aria-hidden="true" className="hero-glow" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow"><span className="status-dot" /> THE NEXT GENERATION OF SOFTWARE DEVELOPMENT</span>
            <h1>
              We price value,
              <br />
              <span>not hours.</span>
            </h1>
            <p className="hero-description">
              Software die werkt voor jouw organisatie. Niet andersom.
              <br />
              Bij Tbird NextGenTech ontwikkelen we veilige, innovatieve en schaalbare
              applicaties die aansluiten op wat jouw organisatie écht nodig heeft.
              Met AI-ondersteunde softwareontwikkeling, moderne technologie en een eerlijk
              prijsmodel maken we digitale innovatie toegankelijker.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">
                Ontdek wat mogelijk is <span aria-hidden="true">→</span>
              </Link>
              <a className="text-link" href="#architectuur">
                Bekijk onze architectuur <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-proof">
              <span className="proof-icon" aria-hidden="true">✳</span>
              <span>Geen traditioneel uurtje-factuurtje. Wel maximale focus op toegevoegde waarde.</span>
            </div>
          </div>
          <div aria-label="Illustratie van een gelaagde softwarearchitectuur" className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-core">
              <span className="core-spark" aria-hidden="true">✳</span>
              <span className="core-name">TBIRD</span>
              <span className="core-caption">NEXTGENTECH PLATFORM</span>
            </div>
            <div className="visual-node node-top">
              <span className="node-icon node-ui" aria-hidden="true">▧</span>
              <span><strong>Presentatie</strong><small>Ervaring, helder geregeld</small></span>
              <span className="node-pulse" />
            </div>
            <div className="visual-node node-right">
              <span className="node-icon node-api" aria-hidden="true">⌘</span>
              <span><strong>Applicatie</strong><small>Logica, veilig verbonden</small></span>
              <span className="node-pulse" />
            </div>
            <div className="visual-node node-bottom">
              <span className="node-icon node-data" aria-hidden="true">◈</span>
              <span><strong>Gegevens</strong><small>Beschermd en betrouwbaar</small></span>
              <span className="node-pulse" />
            </div>
            <div className="visual-node node-left">
              <span className="node-icon node-secure" aria-hidden="true">⌑</span>
              <span><strong>Beveiliging</strong><small>Zero Trust by design</small></span>
              <span className="node-pulse" />
            </div>
            <span className="orbit-label label-top">MODULAIR</span>
            <span className="orbit-label label-bottom">VEILIG ONTWORPEN</span>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>TECHNOLOGIE DIE MET JE MEEBEWEEGT</span>
          <span className="hero-bottom-line" />
          <span>VAN EERSTE IDEE TOT SCHAALBAAR PLATFORM</span>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-layout">
          <div>
            <span className="eyebrow eyebrow-dark">WAAROM TBIRD NEXTGENTECH</span>
            <h2 className="section-title">
              Een nieuwe generatie software.
              <br />
              <span>Een nieuwe manier van samenwerken.</span>
            </h2>
          </div>
          <div className="intro-text">
            <p>
              Traditionele softwareontwikkeling is vaak kostbaar, tijdrovend en onnodig complex.
              Standaardsoftware biedt bovendien regelmatig functionaliteiten waarvoor organisaties
              betalen, maar die zij nauwelijks gebruiken.
            </p>
            <p>
              Wij geloven dat het anders kan.
            </p>
            <p>
              Met moderne technologie, AI en herbruikbare softwarecomponenten ontwikkelen we
              applicaties rondom de specifieke behoeften van jouw organisatie. Zonder overbodige
              functionaliteit, onnodige complexiteit of een verdienmodel dat draait om zoveel
              mogelijk declarabele uren.
            </p>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad" id="value-based-pricing">
        <div className="container intro-layout">
          <div>
            <span className="eyebrow eyebrow-dark">VALUE-BASED PRICING</span>
            <h2 className="section-title">
              Betaal voor wat software oplevert.
              <br />
              <span>Niet voor hoeveel tijd het kost.</span>
            </h2>
          </div>
          <div className="intro-text">
            <p>
              Waarom zou je meer betalen wanneer softwareontwikkeling langer duurt?
            </p>
            <p>
              Bij Tbird NextGenTech geloven we dat de prijs van software gebaseerd moet zijn op
              de waarde die deze voor jouw organisatie vertegenwoordigt.
            </p>
            <p>
              Samen bepalen we welke bedrijfswaarde we willen realiseren en welke investering
              daarbij past. Ons commerciële model stimuleert ons om slimmer, sneller en
              efficiënter te ontwikkelen.
            </p>
            <p>
              Want als wij efficiënter werken, moet ook onze klant daarvan profiteren.
            </p>
            <p>
              <strong>Jouw succes is de basis van ons verdienmodel.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="benefits-section section-pad" id="voordelen">
        <div className="container">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow eyebrow-dark">EEN SLIMMERE MANIER VAN BOUWEN</span>
              <h2 className="section-title">
                Technologie die
                <br />
                <span>het verschil maakt.</span>
              </h2>
            </div>
            <p className="section-heading-note" />
          </div>
          <div className="benefit-grid">
            {benefits.map((benefit) => (
              <article className="benefit-card" key={benefit.number}>
                <div className="benefit-card-top">
                  <span className="benefit-number">{benefit.number}</span>
                  <span aria-hidden="true" className="benefit-arrow">↗</span>
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="architecture-section section-pad" id="architectuur">
        <div aria-hidden="true" className="architecture-glow" />
        <div className="container architecture-layout">
          <div className="architecture-copy">
            <span className="eyebrow"><span className="status-dot" /> SECURITY BY DESIGN</span>
            <h2 className="section-title">
              Krachtig onder de motorkap.
              <br />
              <span>Eenvoudig in gebruik.</span>
            </h2>
            <p>
              Goede software combineert gebruiksgemak met een solide technisch fundament.
            </p>
            <p>
              Onze gelaagde architectuur scheidt presentatie, bedrijfslogica, gegevensopslag
              en beveiliging. Hierdoor kunnen we applicaties gericht onderhouden, beschermen
              en verder ontwikkelen.
            </p>
            <p><strong>Complexe technologie. Een eenvoudige gebruikerservaring.</strong></p>
            <Link className="button button-outline" href="/about#architectuur">
              Ontdek onze architectuur <span aria-hidden="true">→</span>
            </Link>
            <span className="architecture-footnote" />
          </div>
          <div className="architecture-diagram">
            <div className="diagram-topline">
              <span>GELAAGDE APPLICATIEARCHITECTUUR</span>
              <span><i /> VERBONDEN, NIET VERVLOCHTEN</span>
            </div>
            <div className="layer-stack">
              {layers.map((layer, index) => (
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
                  {index < layers.length - 1 && <div aria-hidden="true" className="layer-connector"><span /></div>}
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
      </section>

      <section className="closing-section">
        <div className="container closing-layout">
          <div>
            <span className="eyebrow eyebrow-dark">LET&apos;S BUILD WHAT&apos;S NEXT</span>
            <h2 className="section-title">
              Wat zou jij veranderen
              <br />
              als software <span>geen beperking meer was?</span>
            </h2>
          </div>
          <div className="closing-action">
            <p>
              Een nieuw digitaal product, een slimmer bedrijfsproces of een applicatie die
              eindelijk aansluit op jouw organisatie?
            </p>
            <p>
              Vertel ons wat je wilt bereiken. Samen onderzoeken we hoe technologie daar
              waarde kan toevoegen.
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
