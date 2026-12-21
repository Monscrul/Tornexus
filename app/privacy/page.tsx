import { email } from "../../lib/content";
export const metadata = { title: "Inquiry privacy | Tornexus" };
export default function Privacy() {
  return (
    <main className="wrap block-section policy">
      <a href="/#contact">← Back to consultation</a>
      <h1>Inquiry privacy</h1>
      <p>
        When you request a consultation, Tornexus uses your name, work email,
        organization details, contact preference and message to respond and plan
        a conversation.
      </p>
      <p>
        Our hosting provider handles web requests. We use a temporary request
        counter to limit spam. Resend delivers your inquiry to our email inbox.
        The website does not keep a separate database of submissions.
      </p>
      <p>
        Leave out passwords, credentials, system details and other sensitive
        information. To ask about your information, request a correction or
        deletion, or withdraw consent,{" "}
        {email ? (
          <a href={"mailto:" + email}>email {email}</a>
        ) : (
          <a href="/#contact">use the contact form</a>
        )}
        .
      </p>
    </main>
  );
}
