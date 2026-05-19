import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Velora privacy policy — how we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-velora-primary">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-velora-secondary">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-10">
          <Section title="1. Information we collect">
            <p className="text-sm leading-7 text-velora-secondary">
              We collect information you provide directly, such as when you create an account, submit a listing, or send an inquiry. This includes your name, email address, phone number, and any other details you choose to share.
            </p>
            <p className="mt-3 text-sm leading-7 text-velora-secondary">
              We also automatically collect certain information when you use our platform, including your IP address, browser type, device information, and usage patterns (pages visited, searches performed).
            </p>
          </Section>

          <Section title="2. How we use your information">
            <p className="text-sm leading-7 text-velora-secondary">
              We use the information we collect to:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-velora-secondary">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Provide, maintain, and improve our platform
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Process and display property listings
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Facilitate communication between users and agents
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Send service-related notifications and updates
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Detect and prevent fraud or abuse
              </li>
            </ul>
          </Section>

          <Section title="3. Information sharing">
            <p className="text-sm leading-7 text-velora-secondary">
              We do not sell your personal information. We may share information with:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-velora-secondary">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Other users (e.g., agents see your inquiry details when you contact them)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Service providers who help us operate our platform (hosting, analytics, email)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Law enforcement when required by law or to protect our rights</span>
              </li>
            </ul>
          </Section>

          <Section title="4. Cookies and tracking">
            <p className="text-sm leading-7 text-velora-secondary">
              We use cookies and similar technologies to enhance your experience, analyze usage patterns, and deliver relevant content. You can control cookie preferences through your browser settings.
            </p>
          </Section>

          <Section title="5. Data security">
            <p className="text-sm leading-7 text-velora-secondary">
              We implement industry-standard security measures to protect your information, including encryption in transit and at rest, access controls, and regular security assessments. However, no method of transmission over the internet is 100% secure.
            </p>
          </Section>

          <Section title="6. Your rights">
            <p className="text-sm leading-7 text-velora-secondary">
              Depending on your location, you may have the right to:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-velora-secondary">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Access, correct, or delete your personal data
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Object to or restrict processing of your data
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Request a copy of your data in a portable format
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                Withdraw consent at any time
              </li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-velora-secondary">
              To exercise these rights, contact us at <a href="mailto:hello@velora.com" className="text-velora-accent hover:underline">hello@velora.com</a>.
            </p>
          </Section>

          <Section title="7. Contact us">
            <p className="text-sm leading-7 text-velora-secondary">
              If you have questions about this privacy policy or our data practices, please contact us at <a href="mailto:hello@velora.com" className="text-velora-accent hover:underline">hello@velora.com</a>.
            </p>
          </Section>
        </div>
      </section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-velora-primary">{title}</h2>
      <div className="mt-3">{children}</div>
    </div>
  );
}
