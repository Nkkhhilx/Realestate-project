import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Velora terms of service — the rules and guidelines for using our platform.",
};

export default function TermsPage() {
  return (
    <div className="bg-velora-bg">
      <section className="border-b border-velora-border bg-velora-card">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-tight text-velora-primary">
              Terms of Service
            </h1>
            <p className="mt-4 text-sm text-velora-secondary">
              Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-10">
          <Section title="1. Acceptance of terms">
            <p className="text-sm leading-7 text-velora-secondary">
              By accessing or using Velora, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform. We may update these terms from time to time, and continued use of the platform constitutes acceptance of any changes.
            </p>
          </Section>

          <Section title="2. User accounts">
            <p className="text-sm leading-7 text-velora-secondary">
              To access certain features, you must create an account through our authentication provider (Clerk). You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information when creating your account.
            </p>
            <p className="mt-3 text-sm leading-7 text-velora-secondary">
              We reserve the right to suspend or terminate accounts that violate these terms or engage in fraudulent activity.
            </p>
          </Section>

          <Section title="3. Property listings">
            <p className="text-sm leading-7 text-velora-secondary">
              Agents and property owners may submit listings through our platform. All listings are subject to review and approval before appearing publicly. By submitting a listing, you represent that:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-velora-secondary">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>You have the right to list the property</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>All information provided is accurate and not misleading</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Images are of the actual property being listed</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>The listing complies with all applicable laws and regulations</span>
              </li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-velora-secondary">
              We reserve the right to reject, modify, or remove any listing at our discretion.
            </p>
          </Section>

          <Section title="4. Prohibited conduct">
            <p className="text-sm leading-7 text-velora-secondary">
              You may not use Velora to:
            </p>
            <ul className="mt-3 space-y-2 text-sm text-velora-secondary">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Post false, misleading, or fraudulent listings</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Harass, threaten, or abuse other users</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Scrape, copy, or redistribute content without permission</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Attempt to gain unauthorized access to our systems</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velora-accent" />
                <span>Use the platform for any illegal purpose</span>
              </li>
            </ul>
          </Section>

          <Section title="5. Intellectual property">
            <p className="text-sm leading-7 text-velora-secondary">
              The Velora platform, including its design, code, and branding, is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works from our platform without our express written permission.
            </p>
            <p className="mt-3 text-sm leading-7 text-velora-secondary">
              Content submitted by users (listings, images, descriptions) remains the property of the submitting user, but you grant Velora a non-exclusive license to display and distribute that content on our platform.
            </p>
          </Section>

          <Section title="6. Disclaimer of warranties">
            <p className="text-sm leading-7 text-velora-secondary">
              Velora is provided &quot;as is&quot; without warranties of any kind, express or implied. We do not guarantee the accuracy, completeness, or reliability of listings or user-generated content. We are not responsible for transactions, negotiations, or agreements between users.
            </p>
          </Section>

          <Section title="7. Limitation of liability">
            <p className="text-sm leading-7 text-velora-secondary">
              To the maximum extent permitted by law, Velora shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform. Our total liability for any claim shall not exceed the amount you paid to us, if any, in the past twelve months.
            </p>
          </Section>

          <Section title="8. Termination">
            <p className="text-sm leading-7 text-velora-secondary">
              We may terminate or suspend your account and access to the platform at any time, without prior notice, for conduct that we believe violates these terms or is harmful to other users, us, or third parties.
            </p>
          </Section>

          <Section title="9. Governing law">
            <p className="text-sm leading-7 text-velora-secondary">
              These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Velora operates, without regard to its conflict of law provisions.
            </p>
          </Section>

          <Section title="10. Contact">
            <p className="text-sm leading-7 text-velora-secondary">
              If you have questions about these terms, please contact us at <a href="mailto:hello@velora.com" className="text-velora-accent hover:underline">hello@velora.com</a>.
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
