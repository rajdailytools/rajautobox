import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

function InfoPageFrame({
  title,
  subtitle,
  breadcrumbLabel,
  children,
}: {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: breadcrumbLabel }]} />
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
          {title}
        </h1>
        <p className="mt-2.5 text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {subtitle}
        </p>
      </header>
      <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-9 space-y-6 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
        {children}
      </div>
    </div>
  );
}

export function AboutPage() {
  usePageSEO({
    title: 'About Us — RajAutoBox.online | RajToolBox Network',
    description:
      'Learn about RajAutoBox.online, founded by Raj Singh Sengar under the RajToolBox Network to provide fast, accurate, privacy-first online automotive calculators.',
    canonicalPath: '/about',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ]),
  });

  return (
    <InfoPageFrame
      title="About RajAutoBox.online"
      subtitle="Drive Smarter. Calculate Better. Built for car owners, bike riders, buyers, sellers, and transport professionals."
      breadcrumbLabel="About Us"
    >
      <section className="space-y-3">
        <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white">
          Our Mission
        </h2>
        <p>
          <strong>RajAutoBox.online</strong> is a dedicated automotive tools platform created to
          simplify everyday vehicle math—from real-world mileage and fuel budgeting to car and bike
          loan EMIs, maintenance tracking, depreciation schedules, EV charging costs, and tyre size
          comparisons.
        </p>
        <p>
          Unlike cluttered automotive portals or dealership lead forms, RajAutoBox.online focuses on
          clean, transparent, browser-based calculations that show you the exact formula and
          assumptions behind every output.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white">
          Founder &amp; Parent Network
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-xl bg-neutral-50 dark:bg-[#101114] border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Owner / Founder
            </p>
            <p className="mt-1 text-lg font-display font-bold text-[#171717] dark:text-white">
              {SITE_CONFIG.founder}
            </p>
          </div>
          <div className="rounded-xl bg-neutral-50 dark:bg-[#101114] border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Parent Brand
            </p>
            <p className="mt-1 text-lg font-display font-bold text-[#DC2626]">
              {SITE_CONFIG.parentBrand}
            </p>
          </div>
        </div>
        <p>
          RajAutoBox.online follows the exact privacy-first philosophy pioneered on{' '}
          <a
            href="https://rajtoolbox.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#DC2626] hover:underline"
          >
            RajToolBox.com
          </a>
          : every calculator executes locally inside your browser with zero paywalls and zero server
          data harvesting.
        </p>
      </section>

      <section className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white">
          Important Estimate Notice
        </h2>
        <p>
          All vehicle calculations on RajAutoBox.online are estimates derived strictly from the
          values you enter. They do not represent official manufacturer specifications, live fuel
          prices, certified dealer valuations, insurance quotations, or regulated financial advice.
          Read our full{' '}
          <Link to="/disclaimer" className="text-[#DC2626] font-semibold hover:underline">
            Disclaimer
          </Link>{' '}
          for details.
        </p>
      </section>
    </InfoPageFrame>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  usePageSEO({
    title: 'Contact Us — RajAutoBox.online',
    description:
      'Get in touch with Raj Singh Sengar and the RajAutoBox.online team for automotive tool requests, bug reports, or feedback.',
    canonicalPath: '/contact',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ]),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <InfoPageFrame
      title="Contact Us"
      subtitle="Have a suggestion for a new automotive calculator, formula feedback, or a question for the RajToolBox Network?"
      breadcrumbLabel="Contact Us"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-4">
          <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
            Direct Contact
          </h2>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Reach out directly via email or use the contact form to prepare your inquiry for{' '}
            <strong>{SITE_CONFIG.founder}</strong> ({SITE_CONFIG.parentBrand}).
          </p>
          <div className="rounded-xl bg-neutral-50 dark:bg-[#101114] border border-neutral-200 dark:border-neutral-800 p-4 space-y-2.5 text-sm">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="flex items-center gap-2.5 font-semibold text-[#DC2626] hover:underline"
            >
              <Mail className="w-4 h-4 shrink-0" />
              {SITE_CONFIG.contactEmail}
            </a>
            <p className="flex items-center gap-2.5 text-neutral-600 dark:text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0" />
              Owner / Founder: {SITE_CONFIG.founder}
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          {submitted ? (
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-display font-bold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Message Prepared</span>
              </div>
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                Thank you, <strong>{name}</strong>. Because RajAutoBox.online runs purely client-side
                without third-party tracking servers, click below to send this directly through your
                email client to {SITE_CONFIG.contactEmail}.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                    `[RajAutoBox.online] ${topic} from ${name}`
                  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                  className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors"
                >
                  Open in Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 text-xs font-semibold cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {error && (
                <p role="alert" className="text-xs font-semibold text-[#DC2626]">
                  {error}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-topic" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Subject
                </label>
                <select
                  id="c-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
                >
                  <option>Tool Suggestion</option>
                  <option>Calculation Feedback</option>
                  <option>Bug Report</option>
                  <option>General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what automotive calculator or improvement you would like to see..."
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] px-3.5 py-2.5 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </InfoPageFrame>
  );
}

export function PrivacyPolicyPage() {
  usePageSEO({
    title: 'Privacy Policy — RajAutoBox.online',
    description:
      'Privacy Policy for RajAutoBox.online explaining our client-side processing, local browser preferences, and zero server storage of calculator inputs.',
    canonicalPath: '/privacy-policy',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ]),
  });

  return (
    <InfoPageFrame
      title="Privacy Policy"
      subtitle={`Effective Date: ${SITE_CONFIG.lastUpdated} · Operated by ${SITE_CONFIG.founder} (${SITE_CONFIG.parentBrand}).`}
      breadcrumbLabel="Privacy Policy"
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          1. Client-Side Calculation Privacy
        </h2>
        <p>
          All automotive calculators on RajAutoBox.online run locally inside your web browser. We do
          not transmit, log, or store your vehicle prices, loan details, odometer entries, insurance
          values, or fuel expenses on remote servers.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          2. Local Browser Storage
        </h2>
        <p>
          We use standard browser <code className="font-mono text-xs">localStorage</code> solely to
          remember your Light/Dark mode theme preference and your bookmarked tools on your own
          device. You can clear this data anytime via your browser settings.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          3. External Links
        </h2>
        <p>
          RajAutoBox.online links to verified RajToolBox Network properties such as RajToolBox.com.
          We are not responsible for the privacy practices of external websites outside our control.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          4. Contact Regarding Privacy
        </h2>
        <p>
          If you have any questions about this Privacy Policy, email{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#DC2626] font-semibold hover:underline">
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>
    </InfoPageFrame>
  );
}

export function TermsPage() {
  usePageSEO({
    title: 'Terms and Conditions — RajAutoBox.online',
    description:
      'Terms and Conditions governing the use of RajAutoBox.online automotive calculators and informational content.',
    canonicalPath: '/terms-and-conditions',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Terms and Conditions', path: '/terms-and-conditions' },
    ]),
  });

  return (
    <InfoPageFrame
      title="Terms and Conditions"
      subtitle={`Last Updated: ${SITE_CONFIG.lastUpdated} · Owner / Founder: ${SITE_CONFIG.founder} (${SITE_CONFIG.parentBrand}).`}
      breadcrumbLabel="Terms and Conditions"
    >
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing and using RajAutoBox.online, you agree to use the provided calculators and
          guides strictly for lawful personal, educational, or planning purposes.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          2. Informational &amp; Planning Use Only
        </h2>
        <p>
          All results generated by RajAutoBox.online calculators are mathematical estimates based
          exclusively on the numbers you provide. You are solely responsible for verifying final
          loan agreements, insurance policies, tyre fitment tolerances, and purchase decisions with
          qualified dealers, lenders, insurers, or mechanics.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          3. Intellectual Property
        </h2>
        <p>
          The design, original copy, and structured tools of RajAutoBox.online belong to{' '}
          {SITE_CONFIG.founder} and the {SITE_CONFIG.parentBrand}. You may link freely to our public
          pages, but you may not scrape or republish the platform as a competing mirror.
        </p>
      </section>
      <section className="space-y-2.5">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          4. Limitation of Liability
        </h2>
        <p>
          RajAutoBox.online is provided on an “as-is” basis without warranties of any kind. Neither{' '}
          {SITE_CONFIG.founder} nor {SITE_CONFIG.parentBrand} shall be liable for financial,
          mechanical, or commercial losses arising from reliance on calculator estimates.
        </p>
      </section>
    </InfoPageFrame>
  );
}

export function DisclaimerPage() {
  usePageSEO({
    title: 'Disclaimer — RajAutoBox.online',
    description:
      'Calculation estimate disclaimer for RajAutoBox.online clarifying that vehicle results are planning estimates and not official quotes or financial advice.',
    canonicalPath: '/disclaimer',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Disclaimer', path: '/disclaimer' },
    ]),
  });

  return (
    <InfoPageFrame
      title="Disclaimer"
      subtitle={`RajAutoBox.online · Founded by ${SITE_CONFIG.founder} · Part of ${SITE_CONFIG.parentBrand}.`}
      breadcrumbLabel="Disclaimer"
    >
      <section className="space-y-3">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          Estimates Only — Not Official Quotes or Advice
        </h2>
        <p>
          Every calculator on <strong>RajAutoBox.online</strong> produces mathematical estimates
          calculated directly from user-entered numbers and transparent standard formulas.
          Calculations provided on this website are <strong>not</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Official vehicle manufacturer fuel-economy certifications or technical specifications.</li>
          <li>Live market valuations, dealer trade-in offers, or guaranteed resale prices.</li>
          <li>Official motor insurance quotations, underwriting decisions, or policy contracts.</li>
          <li>Regulated financial, tax, or automotive loan advice.</li>
          <li>Mechanical clearance guarantees for non-OEM wheel or tyre fitments.</li>
        </ul>
      </section>
      <section className="space-y-2.5 pt-4 border-t border-neutral-100 dark:border-neutral-800">
        <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white">
          Independent Verification
        </h2>
        <p>
          Before signing a vehicle loan, purchasing motor insurance, buying or selling a used
          vehicle, or fitting aftermarket tyres, always verify exact terms and technical tolerances
          with your authorized lender, insurer, or certified automotive technician.
        </p>
      </section>
    </InfoPageFrame>
  );
}
