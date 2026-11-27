import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Plan een kennismaking met Tbird NextGenTech en bespreek hoe technologie waarde kan toevoegen aan jouw organisatie.",
};

const topics = [
  {
    number: "01",
    title: "Een nieuw digitaal product",
    text: "Van eerste idee naar een schaalbare applicatie.",
    subject: "Nieuw digitaal product",
  },
  {
    number: "02",
    title: "Een slimmer bedrijfsproces",
    text: "Verminder handmatige werkzaamheden en maak processen eenvoudiger met software die aansluit op jouw organisatie.",
    subject: "Slimmer bedrijfsproces",
  },
  {
    number: "03",
    title: "Een bestaande applicatie vernieuwen",
    text: "Ontdek hoe moderne technologie bestaande oplossingen kan verbeteren of vervangen.",
    subject: "Applicatie vernieuwen",
  },
  {
    number: "04",
    title: "Een technologisch partnership",
    text: "Zoek je een partner die niet alleen software ontwikkelt, maar ook meedenkt over de toekomst van jouw organisatie?",
    subject: "Technologisch partnership",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="page-hero contact-hero">
        <div aria-hidden="true" className="hero-grid" />
        <div className="container page-hero-content">
          <span className="eyebrow"><span className="status-dot" /> LET&apos;S TALK ABOUT VALUE</span>
          <h1>
            Een goed idee verdient
            <br />
            <span>meer dan een offerte.</span>
          </h1>
          <p>
            Iedere samenwerking begint met begrijpen wat een organisatie wil bereiken.
            Daarom praten we liever over jouw ambities, uitdagingen en bedrijfsprocessen
            dan over technische specificaties, ontwikkeluren of projectbudgetten.
            Samen onderzoeken we waar technologie daadwerkelijk waarde kan toevoegen en dat bepaalt ons verdienmodel.
          </p>
          <div className="page-hero-meta">
            <span>VERTEL ONS WAT JE WILT BEREIKEN</span>
            <span aria-hidden="true">✳</span>
            <span>WE DENKEN MET JE MEE</span>
          </div>
        </div>
      </section>

      <section className="contact-content section-pad">
        <div className="container contact-layout">
          <div className="contact-intro">
            <span className="eyebrow eyebrow-dark">WAAR KUNNEN WE JE MEE HELPEN?</span>
            <h2 className="section-title">
              Waar kunnen we
              <br />
              <span>jou bij helpen?</span>
            </h2>
            <p>
              Vertel ons waar je vandaag tegenaan loopt en welke mogelijkheden je voor de toekomst ziet.
            </p>
            <a
              className="contact-email"
              href="mailto:info@tbirdnextgentech.com?subject=Vraag%20aan%20Tbird%20NextGenTech"
            >
              <span aria-hidden="true" className="contact-email-icon">↗</span>
              <span><small>ALGEMENE VRAGEN</small><strong>info@tbirdnextgentech.com</strong></span>
            </a>
            <address className="company-details">
              <strong>Tbird NextGenTech BV</strong>
              <span>Vuurtoren 11</span>
              <span>3894 KA Zeewolde</span>
              <span className="company-registration">KvK 99983664</span>
            </address>
          </div>
          <div className="contact-topics">
            <span className="contact-topics-label">KIES JE ONDERWERP</span>
            {topics.map((topic) => (
              <a
                className="contact-topic"
                href={`mailto:info@tbirdnextgentech.com?subject=${encodeURIComponent(topic.subject)}`}
                key={topic.number}
              >
                <span className="topic-number">{topic.number}</span>
                <span className="topic-copy"><strong>{topic.title}</strong><small>{topic.text}</small></span>
                <span aria-hidden="true" className="topic-arrow">↗</span>
              </a>
            ))}
            <div className="contact-note">
              <span aria-hidden="true">✳</span>
              <p>
                Liever eerst zien hoe we denken?{" "}
                <Link href="/about">Lees meer over onze aanpak</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="container contact-bottom-inner">
          <div>
            <span className="eyebrow">GEEN VERKOOPPRAATJE. GEWOON EEN GOED GESPREK.</span>
            <h2>Geen verkooppraatje. Gewoon een goed gesprek.</h2>
          </div>
          <span className="contact-bottom-mark" aria-hidden="true">✳</span>
          <p>
            Vertel ons wat je wilt bereiken. Wij denken graag met je mee over de mogelijkheden,
            de bedrijfswaarde en een passende samenwerking.
            <br />
            <a href="mailto:info@tbirdnextgentech.com?subject=Kennismaking%20met%20Tbird%20NextGenTech">
              <strong>Plan een kennismaking →</strong>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
