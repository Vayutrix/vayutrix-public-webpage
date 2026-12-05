export type LegalDocId = 'privacy' | 'terms'

export type LegalSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type LegalDocument = {
  id: LegalDocId
  title: string
  effectiveDate: string
  intro: string
  sections: LegalSection[]
  contactNote: string
}

const COMPANY = 'Vayutrix'
const CONTACT = 'hello@vayutrix.com'
const LOCATION = 'Chicopee, MA, USA 01013'
const EFFECTIVE = 'December 5, 2026'

export const LEGAL_DOCUMENTS: Record<LegalDocId, LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    effectiveDate: EFFECTIVE,
    intro: `This Privacy Policy describes how ${COMPANY} (“we,” “us,” or “our”) collects, uses, shares, and protects personal information when you visit vayutrix.com, contact us, or use our products and services (collectively, the “Services”). By using the Services, you agree to this Policy.`,
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'We collect information you provide directly and information gathered automatically when you use the Services.',
        ],
        bullets: [
          'Contact details such as name, email address, phone number, and message content when you submit a form or email us.',
          'Account or business details you provide when registering for or configuring our products.',
          'Technical data such as IP address, browser type, device information, pages visited, and approximate location derived from IP.',
          'Cookies and similar technologies used for essential site functions, preferences, and analytics.',
        ],
      },
      {
        heading: '2. How We Use Information',
        paragraphs: ['We use personal information to:'],
        bullets: [
          'Respond to inquiries and provide customer support.',
          'Operate, maintain, secure, and improve the Services.',
          'Send service-related notices and, where permitted, product updates or marketing communications.',
          'Detect, prevent, and investigate fraud, abuse, or security incidents.',
          'Comply with legal obligations and enforce our Terms of Service.',
        ],
      },
      {
        heading: '3. Artificial Intelligence (AI)',
        paragraphs: [
          `${COMPANY} may use artificial intelligence and machine-learning tools—including third-party AI providers—to power features such as content assistance, analytics insights, support responses, and product functionality.`,
        ],
        bullets: [
          'AI features may process prompts, files, or other inputs you choose to submit within a product.',
          'We instruct AI providers not to use customer content to train their general models where contractual controls allow.',
          'Do not submit sensitive personal data to AI features unless a product specifically requires it and you have a lawful basis to do so.',
          'AI outputs may be inaccurate or incomplete; you should review them before relying on them for business or legal decisions.',
        ],
      },
      {
        heading: '4. Sharing of Information',
        paragraphs: [
          'We do not sell your personal information. We may share information with:',
        ],
        bullets: [
          'Service providers who help us host, secure, analyze, communicate, or operate the Services (including cloud and AI vendors) under confidentiality obligations.',
          'Professional advisors, or authorities when required by law or to protect rights, safety, and security.',
          'A successor entity in connection with a merger, acquisition, or asset sale, subject to appropriate protections.',
        ],
      },
      {
        heading: '5. Cookies & Analytics',
        paragraphs: [
          'We use essential cookies to run the site. With your browser settings or applicable consent tools, we may also use analytics cookies to understand traffic and improve experience. You can control cookies through your browser; disabling some cookies may affect site functionality.',
        ],
      },
      {
        heading: '6. Data Retention & Security',
        paragraphs: [
          'We retain personal information only as long as needed for the purposes described in this Policy, unless a longer period is required by law. We use administrative, technical, and organizational safeguards designed to protect information; no method of transmission or storage is completely secure.',
        ],
      },
      {
        heading: '7. Your Rights & Choices',
        paragraphs: [
          'Depending on your location, you may have rights to access, correct, delete, or export your personal information, or to object to or restrict certain processing. To exercise these rights, contact us using the details below. You may also unsubscribe from marketing emails via the link in those messages.',
        ],
      },
      {
        heading: '8. International Transfers',
        paragraphs: [
          'We are headquartered in the United States. If you access the Services from other regions, your information may be processed in the U.S. or other countries where we or our providers operate, which may have different data-protection laws.',
        ],
      },
      {
        heading: '9. Children’s Privacy',
        paragraphs: [
          'The Services are not directed to children under 16, and we do not knowingly collect personal information from children. If you believe a child has provided us information, contact us and we will take appropriate steps to delete it.',
        ],
      },
      {
        heading: '10. Changes to This Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time. The “Effective date” above will change when we post updates. Continued use of the Services after changes means you accept the revised Policy.',
        ],
      },
    ],
    contactNote: `Questions about privacy? Email ${CONTACT}. ${COMPANY}, ${LOCATION}.`,
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    effectiveDate: EFFECTIVE,
    intro: `These Terms of Service (“Terms”) govern your access to and use of websites, products, and services offered by ${COMPANY} (“we,” “us,” or “our”). By accessing or using the Services, you agree to these Terms. If you are using the Services on behalf of an organization, you represent that you have authority to bind that organization.`,
    sections: [
      {
        heading: '1. Eligibility & Accounts',
        paragraphs: [
          'You must be at least 18 years old (or the age of majority where you live) to use the Services. You are responsible for maintaining the confidentiality of account credentials and for all activity under your account. Provide accurate information and notify us promptly of any unauthorized use.',
        ],
      },
      {
        heading: '2. Services & License',
        paragraphs: [
          `We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Services for your internal business or personal purposes in accordance with these Terms. We reserve all rights not expressly granted. You may not copy, modify, reverse engineer, or create derivative works of the Services except as permitted by law or a written agreement with ${COMPANY}.`,
        ],
      },
      {
        heading: '3. Acceptable Use',
        paragraphs: ['You agree not to:'],
        bullets: [
          'Use the Services for unlawful, harmful, fraudulent, or abusive purposes.',
          'Interfere with or disrupt the Services, security, or other users.',
          'Upload malware, scrape without permission, or attempt unauthorized access.',
          'Send spam or violate anti-spam, privacy, or telecommunications laws when using messaging or marketing features.',
          'Misrepresent your identity or affiliation with any person or entity.',
        ],
      },
      {
        heading: '4. Artificial Intelligence (AI) Features',
        paragraphs: [
          'Some Services include AI-assisted features. By using those features, you acknowledge and agree that:',
        ],
        bullets: [
          'AI outputs are generated automatically and may be incorrect, biased, incomplete, or unsuitable for your use case.',
          'You are solely responsible for reviewing AI outputs before relying on them, publishing them, or using them in production systems.',
          'You must not use AI features to generate illegal content, to infringe others’ rights, or to make automated decisions that violate applicable law without human oversight where required.',
          'Inputs you submit to AI features may be processed by us and by third-party AI providers under our agreements with them.',
          'We do not guarantee continuous availability of any specific AI model or feature.',
        ],
      },
      {
        heading: '5. Your Content',
        paragraphs: [
          'You retain ownership of content you submit to the Services (“Your Content”). You grant us a worldwide, non-exclusive license to host, process, transmit, and display Your Content solely as needed to provide and improve the Services. You represent that you have all rights necessary to submit Your Content and that it does not violate law or third-party rights.',
        ],
      },
      {
        heading: '6. Third-Party Services',
        paragraphs: [
          'The Services may integrate with third-party platforms (including cloud providers and AI vendors). Their terms and privacy policies apply to your use of those platforms. We are not responsible for third-party services we do not control.',
        ],
      },
      {
        heading: '7. Fees & Trials',
        paragraphs: [
          'Paid plans, if offered, are described at purchase or in an order form. Fees are non-refundable except where required by law or expressly stated. We may change pricing with notice for renewals. Trials may be modified or ended at our discretion.',
        ],
      },
      {
        heading: '8. Intellectual Property',
        paragraphs: [
          `The Services, including software, designs, trademarks, and documentation, are owned by ${COMPANY} or its licensors and are protected by intellectual property laws. “Vayutrix,” related marks, and product names are trademarks of ${COMPANY}.`,
        ],
      },
      {
        heading: '9. Disclaimers',
        paragraphs: [
          'THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICES OR AI OUTPUTS WILL BE UNINTERRUPTED, ERROR-FREE, OR MEET YOUR REQUIREMENTS.',
        ],
      },
      {
        heading: '10. Limitation of Liability',
        paragraphs: [
          `TO THE MAXIMUM EXTENT PERMITTED BY LAW, ${COMPANY.toUpperCase()} AND ITS AFFILIATES WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR GOODWILL. OUR TOTAL LIABILITY FOR ANY CLAIM ARISING OUT OF THE SERVICES WILL NOT EXCEED THE AMOUNTS YOU PAID US FOR THE SERVICES IN THE TWELVE (12) MONTHS BEFORE THE CLAIM.`,
        ],
      },
      {
        heading: '11. Indemnification',
        paragraphs: [
          'You will defend and indemnify us against claims arising from Your Content, your use of the Services, your use of AI outputs, or your violation of these Terms or applicable law.',
        ],
      },
      {
        heading: '12. Suspension & Termination',
        paragraphs: [
          'We may suspend or terminate access if you breach these Terms, create risk or legal exposure, or for non-payment. You may stop using the Services at any time. Provisions that by their nature should survive will survive termination.',
        ],
      },
      {
        heading: '13. Governing Law',
        paragraphs: [
          `These Terms are governed by the laws of the Commonwealth of Massachusetts, USA, without regard to conflict-of-law rules. Courts located in Massachusetts will have exclusive jurisdiction, except where prohibited by law.`,
        ],
      },
      {
        heading: '14. Changes',
        paragraphs: [
          'We may update these Terms from time to time. Material changes will be indicated by updating the effective date. Continued use after changes become effective constitutes acceptance.',
        ],
      },
    ],
    contactNote: `Questions about these Terms? Email ${CONTACT}. ${COMPANY}, ${LOCATION}.`,
  },
}
