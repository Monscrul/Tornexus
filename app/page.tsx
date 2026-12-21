import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ScanLine,
  ShieldCheck,
  MessagesSquare,
  Route,
  FlaskConical,
  Users,
  Plus,
  ChevronDown,
} from "lucide-react";
import {
  nav,
  services,
  steps,
  founders,
  socials,
  email,
  audiences,
  plannedResearch,
  undecidedInterest,
} from "../lib/content";
import { Brand, Header, InstrumentBar } from "../components/Header";
import Scope from "../components/Scope";
import Network from "../components/Network";
import Inquiry from "../components/Inquiry";
import Reveal from "../components/Reveal";
const serviceIcons = [MessagesSquare, ScanLine, ShieldCheck, Users, Route];
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section id="home" className="hero grid-bg">
          <Scope />
          <div className="wrap relative flex flex-col justify-center grow pointer-events-none">
            <div className="intro" data-enter="">
              <h1>
                SEE BEYOND
                <br />
                <span>THE THREAT</span>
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
        <section
          className="block-section wrap"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="services-heading">
            <h2 id="services-title">Cybersecurity services</h2>
            <a className="btn" href="#contact" data-service={undecidedInterest}>
              Help me choose a service <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="service-list">
            {services.map(([name, summary, detail], index) => {
              const Icon = serviceIcons[index];
              const titleId = `service-title-${index}`;
              const actionId = `service-action-${index}`;
              return (
                <details key={name}>
                  <summary aria-labelledby={`${titleId} ${actionId}`}>
                    <Icon
                      className="service-icon"
                      size={24}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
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
          </div>
          <aside className="planned-research" aria-labelledby="research-title">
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
        </section>
        <section className="grid-bg panel">
          <div className="wrap block-section">
            <Reveal label="02 / Threat awareness protocol">
              Explore a simulated network.
            </Reveal>
            <Network />
          </div>
        </section>
        <section className="wrap block-section" id="approach">
          <Reveal label="03 / Our approach">
            Understand. Protect. Evolve.
          </Reveal>
          <ol className="timeline">
            {steps.map(([title, copy], i) => (
              <li key={title}>
                <span className="mono">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="about" className="panel">
          <div className="wrap block-section">
            <Reveal label="04 / About Tornexus">
              Security through foresight.
            </Reveal>
            <div className="split">
              <div className="values">
                {["Precision", "Integrity", "Vigilance", "Innovation"].map(
                  (v) => (
                    <span key={v}>{v}</span>
                  ),
                )}
              </div>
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
            <h3 className="team-title">Founding team</h3>
            <div className="team">
              {founders.map((person, i) => (
                <article key={i}>
                  {person.photo ? (
                    <img alt={person.name} src={person.photo} />
                  ) : (
                    <div className="portrait grid-bg">
                      <img alt="" src="/tornexus-icon-white.svg" />
                    </div>
                  )}
                  <div className="mono">
                    {person.role} / 0{i + 1}
                  </div>
                  <h3>{person.name || "Profile forthcoming"}</h3>
                  <p>{person.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="block-section wrap">
          <Reveal label="05 / Who we help">Guidance for growing teams.</Reveal>
          <div className="split">
            <p>
              We work with businesses that need practical cybersecurity
              guidance, especially those without a dedicated security team.
            </p>
            <div>
              {audiences.map(([title, copy]) => (
                <details className="row" key={title}>
                  <summary>
                    {title}
                    <Plus className="plus" size={18} />
                  </summary>
                  <p>{copy}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="panel grid-bg">
          <div className="wrap split block-section">
            <div>
              <Reveal label="06 / Consultation">
                YOUR SECURITY STARTS HERE.
              </Reveal>
              <p>
                Understand your risks before they become incidents. Start a
                conversation with Tornexus about your organization's
                cybersecurity needs.
              </p>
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
