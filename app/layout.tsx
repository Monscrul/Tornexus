import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import { connection } from "next/server";
import { site } from "../lib/content";
import ScrollbarVisibility from "../components/ScrollbarVisibility";
const title = "Tornexus — Cybersecurity Consultation in Cebu, Philippines";
const description =
  "Understand digital risks and plan practical security improvements with Tornexus. Cybersecurity consultation, risk assessment and hardening for businesses.";
export const metadata = {
  metadataBase: new URL(site),
  title,
  description,
  openGraph: { title, description, type: "website" },
  icons: { icon: "/tornexus-favicon.svg?v=2" },
  other: { "page-type": "service", "site-kind": "tech" },
};
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  return (
    <html lang="en" data-type="service">
      <body>
        <ScrollbarVisibility />
        {children}
      </body>
    </html>
  );
}
