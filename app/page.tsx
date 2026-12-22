import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  FlaskConical,
  ChevronDown,
} from "lucide-react";
import {
  nav,
  services,
  steps,
  founders,
  socials,
  email,
  plannedResearch,
  undecidedInterest,
} from "../lib/content";
import { Brand, Header, InstrumentBar } from "../components/Header";
import Scope from "../components/Scope";
import HeroGlitchText from "../components/HeroGlitchText";
import Network from "../components/Network";
import CursorGridBackdrop from "../components/CursorGridBackdrop";
import VeilBackdrop from "../components/VeilBackdrop";
import Inquiry from "../components/Inquiry";
import Reveal from "../components/Reveal";
import { EmblemField, StageDiagram } from "../components/SectionArt";
import AudienceMap from "../components/AudienceMap";
import SectionMotion from "../components/SectionMotion";
import ServiceDiagram from "../components/ServiceDiagram";
import TerminalBackdrop from "../components/TerminalBackdrop";
import ContactField from "../components/ContactField";
import SpotlightCard from "../components/react-bits/SpotlightCard";
import "./sections.css";
import "./experience.css";
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <SectionMotion />
        <section id="home" className="hero grid-bg">
          <Scope />
          <div className="wrap relative flex flex-col justify-center grow pointer-events-none">
            <div className="intro" data-enter="">
              <h1>
                SEE BEYOND
                <br />
                <HeroGlitchText text="THE THREAT" />
                <b>.</b>
              </h1>
              <p>
                Cybersecurity guidance for businesses without a dedicated
                security team. Find your biggest risks and decide what to fix
                first.
              </p>
              <div className="actions flex">
                <a className="btn primary" href="#contact">
                  Request a Consultation <ArrowUpRight />
                </a>
                <a className="btn" href="#services">
                  Explore Our Services <ArrowDown />
                </a>
              </div>
            </div>
            <InstrumentBar />
          </div>
        </section>
        <section id="services" aria-labelledby="services-title">
          <TerminalBackdrop variant="services" />
          <div className="wrap block-section">
            <div className="services-heading">
              <h2 id="services-title">Cybersecurity services</h2>
              <div
                className="service-pulse"
                data-section-art=""
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 260 64"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <path
                    id="signal"
                    d="M0 32H43L49 29 54 35 61 19 69 44 75 32H107L116 26 121 36 130 4 139 58 146 22 154 32H180L187 25 194 40 201 32H260"
                  />
                  <use href="#signal" />
                </svg>
              </div>
              <a
                className="btn"
                href="#contact"
                data-service={undecidedInterest}
              >
                Help me choose a service <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <SpotlightCard
              className="service-list"
              spotlightColor="#baa1f8"
              spotlightSize={340}
              intensity={0.14}
              softness={0.84}
              proximity={0}
              smoothing={0.22}
              borderGlow={0.6}
              grain={0.17}
            >
              {services.map(([name, summary, detail], index) => {
                const titleId = `service-title-${index}`;
                const actionId = `service-action-${index}`;
                return (
                  <details key={name}>
                    <summary aria-labelledby={`${titleId} ${actionId}`}>
                      <ServiceDiagram index={index} />
                      <span className="service-title" id={titleId}>
                        {name}
                      </span>
                      <span className="service-summary">{summary}</span>
                      <span className="service-disclosure" id={actionId}>
                        Service details{" "}
                        <ChevronDown size={16} aria-hidden="true" />
                      </span>
                    </summary>
                    <div className="service-detail">
                      <p>{detail}</p>
                      <a
                        className="inline-link"
                        href="#contact"
                        data-service={name}
                        aria-label={`Discuss ${name}`}
                      >
                        Discuss this service <ArrowUpRight aria-hidden="true" />
                      </a>
                    </div>
                  </details>
                );
              })}
            </SpotlightCard>
            <aside
              className="planned-research"
              aria-labelledby="research-title"
            >
              <FlaskConical
                className="service-icon"
                size={24}
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <div>
                <span className="mono">Planned research</span>
                <h3 id="research-title">{plannedResearch.name}</h3>
              </div>
              <p>{plannedResearch.description}</p>
            </aside>
          </div>
        </section>
        <section className="panel" id="awareness">
          <CursorGridBackdrop variant="awareness" />
          <div className="wrap block-section">
            <Reveal label="02 / Threat awareness protocol">
              Explore a simulated network.
            </Reveal>
            <Network />
          </div>
        </section>
        <section id="approach">
          <TerminalBackdrop variant="approach" />
          <div className="wrap block-section">
            <Reveal label="03 / Our approach">
              Understand. Protect. Evolve.
            </Reveal>
            <ol className="timeline">
              {steps.map(([title, copy], i) => (
                <li key={title}>
                  <StageDiagram stage={title} />
                  <div className="step-index mono">0{i + 1}</div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="about" className="panel">
          <VeilBackdrop />
          <div className="wrap block-section">
            <Reveal label="04 / About Tornexus">
              Security through foresight.
            </Reveal>
            <div className="split about-profile">
              <EmblemField />
              <div>
                <p>
                  Tornexus is an emerging cybersecurity and technology company
                  based in Cebu, Philippines. Our mission is to make
                  cybersecurity understandable, accessible and practical for
                  businesses.
                </p>
                <p>
                  We help teams decide what to protect first and how to improve
                  their everyday practices. Our long-term research interests
                  include intelligent threat detection and security automation.
                </p>
              </div>
            </div>
            <ul className="values" aria-label="Our values">
              {["Precision", "Integrity", "Vigilance", "Innovation"].map(
                (value) => (
                  <li key={value}>{value}</li>
                ),
              )}
            </ul>
            <h3 className="team-title">Founding team</h3>
            <div className="team">
              {founders.map((person, i) => (
                <article
                  key={i}
                  className={person.photo ? undefined : "pending-profile"}
                >
                  {person.photo ? (
                    <img alt={person.name} src={person.photo} />
                  ) : (
                    <div className="portrait grid-bg">
                      <img alt="" src="/tornexus-icon-white.svg" />
                    </div>
                  )}
                  <div>
                    <div className="mono">
                      {person.role} / 0{i + 1}
                    </div>
                    <h4>{person.name || "Profile forthcoming"}</h4>
                    {person.bio && <p>{person.bio}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="who-we-help">
          <CursorGridBackdrop variant="audience" />
          <div className="wrap block-section">
            <Reveal label="05 / Who we help">
              Guidance for growing teams.
            </Reveal>
            <AudienceMap />
          </div>
        </section>
        <section id="contact" className="panel grid-bg">
          <div className="wrap split block-section">
            <div className="contact-intro">
              <Reveal label="06 / Consultation">
                YOUR SECURITY STARTS HERE.
              </Reveal>
              <p>
                Understand your risks before they become incidents. Start a
                conversation with Tornexus about your organization's
                cybersecurity needs.
              </p>
              <ContactField />
            </div>
            <Inquiry />
          </div>
        </section>
      </main>
      <footer className="grid-bg">
        <div className="wrap">
          <div className="foot">
            <div>
              <Brand />
              <p>
                Cybersecurity consultation and risk assessment for businesses.
              </p>
            </div>
            <div>
              {nav.map(([label, id]) => (
                <a key={id} href={"#" + id}>
                  {label}
                </a>
              ))}
            </div>
            <div>
              Cebu, Philippines
              {email ? (
                <a href={"mailto:" + email}>{email}</a>
              ) : (
                <a href="#contact">Contact Tornexus ↗</a>
              )}
              {socials.map(
                ([label, url]) =>
                  url && (
                    <a key={label} href={url}>
                      {label} ↗
                    </a>
                  ),
              )}
              <a href="/privacy">Privacy policy</a>
            </div>
            <a href="#home" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
          <div className="footer-signature">
            <TerminalBackdrop variant="footer" />
            <div
              aria-hidden="true"
              className="footer-mark"
              data-section-art=""
            />
          </div>
          <div className="end mono flex justify-between">
            <span>© {new Date().getFullYear()} Tornexus</span>
            <span className="eyebrow">
              <i />
              Website online
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
