export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: 'Are all automotive calculators on RajAutoBox.online free to use?',
    answer:
      'Yes. Every calculator on RajAutoBox.online is 100% free with no account sign-up, subscription paywalls, or usage limits.',
  },
  {
    question: 'Do my vehicle details or financial inputs get sent to any server?',
    answer:
      'No. All calculations run privately inside your web browser using client-side math. Your loan figures, vehicle costs, and fuel entries are never uploaded or stored on external servers.',
  },
  {
    question: 'Does RajAutoBox.online use live fuel prices or official manufacturer quotes?',
    answer:
      'No. Because fuel rates, insurance tariffs, and service charges vary by city and dealer, every tool calculates transparently from the exact numbers you enter. Results for resale value, depreciation, and insurance are clearly labeled as planning estimates.',
  },
  {
    question: 'Can I switch between kilometres, miles, litres, gallons, and currencies?',
    answer:
      'Yes. Relevant tools include built-in unit and currency selectors (such as km/L, MPG, L/100km, ₹, $, €, £, and kWh) so drivers worldwide can compute in their preferred units.',
  },
  {
    question: 'Who created RajAutoBox.online?',
    answer:
      'RajAutoBox.online is founded and maintained by Raj Singh Sengar as part of the RajToolBox Network, bringing the same clean, fast, privacy-first browser utility design to automotive owners and transport planners.',
  },
];
