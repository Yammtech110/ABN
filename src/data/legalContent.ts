/** Store-facing legal & help copy. Hosted mirrors live under /legal/*.html */

export type LegalBlock = { p: string } | { ul: string[] };

export type LegalSection = {
  heading: string;
  blocks: LegalBlock[];
};

export type LegalDocId =
  | 'about'
  | 'privacy'
  | 'terms'
  | 'guidelines'
  | 'subscription'
  | 'businessTerms'
  | 'jobDisclaimer'
  | 'reporting'
  | 'deletion'
  | 'faq'
  | 'contact';

export const LEGAL_EFFECTIVE_DATE = 'August 14, 2026';
export const SUPPORT_EMAIL = 'info@yamestimation.com';
export const SUPPORT_PHONE = '+1 571-368-9413';
export const SUPPORT_PHONE_TEL = '+15713689413';
export const SUPPORT_LOCATION = 'Woodbridge, Virginia, United States';
export const EMAIL_PROVIDER = 'Brevo (Sendinblue)';
export const PUBLIC_SITE_ORIGIN = 'https://abn-1.onrender.com';
export const DELETE_ACCOUNT_PATH = '/delete-account';
export const DELETE_ACCOUNT_URL = `${PUBLIC_SITE_ORIGIN}${DELETE_ACCOUNT_PATH}`;

export const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=ABN%20Support`;
export const APPEALS_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=ABN%20Appeal`;
export const PRIVACY_MAILTO = `mailto:${SUPPORT_EMAIL}?subject=ABN%20Privacy`;

/** Public paths when the static site is deployed (Render / web). */
export const LEGAL_PATHS: Record<LegalDocId, string> = {
  about: '/legal/about.html',
  privacy: '/legal/privacy.html',
  terms: '/legal/terms.html',
  guidelines: '/legal/guidelines.html',
  subscription: '/legal/subscription.html',
  businessTerms: '/legal/business-terms.html',
  jobDisclaimer: '/legal/job-disclaimer.html',
  reporting: '/legal/reporting.html',
  deletion: '/legal/deletion.html',
  faq: '/legal/faq.html',
  contact: '/legal/contact.html',
};

const p = (text: string): LegalBlock => ({ p: text });
const ul = (items: string[]): LegalBlock => ({ ul: items });

export const LEGAL_DOCS: Record<LegalDocId, { title: string; updated: string; sections: LegalSection[] }> = {
  about: {
    title: 'About ABN',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'About Ahlebait Network',
        blocks: [
          p('Ahlebait Network (ABN) is a U.S.-based community platform created to help members of the Shia community Connect, Collaborate, and Grow.'),
          p('ABN provides one place where community members can discover businesses, find service providers, explore employment opportunities, and build stronger professional and community connections.'),
          p('ABN is based in Woodbridge, Virginia, United States, and is initially launching in the United States. We may expand ABN to additional countries and regions in the future.'),
        ],
      },
      {
        heading: 'Our Mission',
        blocks: [
          p('Our mission is to strengthen connections within the Shia community by making it easier for community members to:'),
          ul([
            'Discover businesses serving the community.',
            'Find trusted service providers.',
            'Discover employment opportunities.',
            'Support participating businesses.',
            'Build professional connections.',
            'Help businesses reach relevant customers.',
            'Help service providers grow their presence.',
          ]),
        ],
      },
      {
        heading: 'Who ABN Is For',
        blocks: [
          p('ABN is primarily designed for members of the Shia community.'),
          p('Businesses do not necessarily have to be Shia-owned to participate. Businesses that genuinely serve the Shia community may apply for listing, provided they respect ABN’s mission and comply with our policies.'),
        ],
      },
      {
        heading: 'Community-Focused, Independently Operated',
        blocks: [
          p('ABN is an independently operated, community-focused platform.'),
          p('ABN is not represented as a nonprofit, charitable organization, or tax-exempt organization.'),
          p('Business and service-provider membership fees help support the operation and continued development of the platform, including technology infrastructure, moderation, support, administration, staffing, security, and community development.'),
        ],
      },
      {
        heading: 'Our Principle',
        blocks: [p('CONNECT • COLLABORATE • GROW')],
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Overview',
        blocks: [
          p('Ahlebait Network (“ABN,” “we,” “us,” or “our”) respects the privacy of our users.'),
          p('This Privacy Policy explains how information is collected, used, stored, disclosed, and protected when you use the ABN mobile application, website, and related services.'),
          p('By using ABN, you acknowledge the practices described in this Privacy Policy.'),
        ],
      },
      {
        heading: '2.1 Information We Collect',
        blocks: [p('Depending on how you use ABN, we may collect the categories of information described below.')],
      },
      {
        heading: 'Account Information',
        blocks: [
          p('This may include:'),
          ul([
            'Name',
            'Email address',
            'Telephone number',
            'Account credentials',
            'Profile information you choose to provide',
          ]),
          p('Passwords are securely handled through our authentication infrastructure and are not stored by ABN in readable plain-text form.'),
        ],
      },
      {
        heading: 'Business Information',
        blocks: [
          p('Business owners may provide:'),
          ul([
            'Business name',
            'Business category',
            'Business description',
            'Business logo',
            'Business images',
            'Business address',
            'City and state',
            'Telephone number',
            'Email address',
            'Website',
            'WhatsApp/contact information',
            'Business hours',
            'Hiring information',
            'Job listings',
            'Other information required for review',
          ]),
        ],
      },
      {
        heading: 'Service Provider Information',
        blocks: [
          p('Service providers may provide:'),
          ul([
            'Name',
            'Profile photograph',
            'Service category',
            'Service description',
            'Experience',
            'Service area',
            'Contact information',
            'Email address',
            'WhatsApp/contact information',
            'Other profile information',
          ]),
        ],
      },
      {
        heading: 'Reviews and User Content',
        blocks: [
          p('ABN may collect information submitted through:'),
          ul([
            'Reviews',
            'Ratings',
            'Comments',
            'Reports',
            'Business submissions',
            'Service-provider profiles',
            'Job postings',
            'Support requests',
            'Appeals',
          ]),
          p('ABN currently does not provide direct in-app messaging between users.'),
        ],
      },
      {
        heading: 'Technical Information',
        blocks: [
          p('ABN may automatically process technical information necessary to operate and secure the service, which may include:'),
          ul([
            'IP address',
            'Device information',
            'Operating system',
            'App version',
            'Login activity',
            'Error and diagnostic information',
            'Security information',
            'Usage information',
          ]),
        ],
      },
      {
        heading: 'Location',
        blocks: [
          p('ABN does not currently collect precise GPS location.'),
          p('Users may voluntarily provide general location information such as:'),
          ul(['City', 'State', 'Business address', 'Service area']),
        ],
      },
      {
        heading: '2.2 How We Use Information',
        blocks: [
          p('ABN may use information to:'),
          ul([
            'Create and authenticate accounts.',
            'Operate user profiles.',
            'Display business listings.',
            'Display service-provider profiles.',
            'Display job opportunities.',
            'Review business registrations.',
            'Review service-provider registrations.',
            'Moderate reviews and comments.',
            'Investigate reports.',
            'Respond to appeals.',
            'Provide customer support.',
            'Process account recovery.',
            'Send OTPs or verification emails.',
            'Maintain subscription status.',
            'Prevent fraud and abuse.',
            'Protect ABN users.',
            'Improve ABN functionality.',
            'Maintain platform security.',
            'Meet legal obligations.',
          ]),
        ],
      },
      {
        heading: '2.3 Public Information',
        blocks: [
          p('Information intentionally published through a business or service-provider profile may become visible to ABN users.'),
          p('This may include:'),
          ul([
            'Business/service name',
            'Logo or profile image',
            'Description',
            'Category',
            'City',
            'Business address',
            'Email',
            'Telephone number',
            'WhatsApp contact',
            'Website',
            'Hours',
            'Reviews',
            'Ratings',
            'Job opportunities',
          ]),
          p('Users should not publish information they do not want displayed publicly.'),
        ],
      },
      {
        heading: '2.4 Service Providers Used by ABN',
        blocks: [
          p('ABN currently uses or plans to use third-party infrastructure including:'),
        ],
      },
      {
        heading: 'Supabase',
        blocks: [
          p('Used for functions such as:'),
          ul([
            'Authentication',
            'Database services',
            'Account information',
            'Business records',
            'Service-provider records',
            'Application data',
          ]),
        ],
      },
      {
        heading: 'Render',
        blocks: [
          p('Used for:'),
          ul(['Server/backend hosting', 'API infrastructure', 'Application processing']),
        ],
      },
      {
        heading: 'Email Provider',
        blocks: [
          p(`ABN uses ${EMAIL_PROVIDER} as its third-party email service for functionality such as:`),
          ul([
            'Account verification',
            'OTP delivery',
            'Password recovery',
            'Notifications',
            'Support communication',
          ]),
          p('Each provider may process information according to its own privacy practices.'),
        ],
      },
      {
        heading: '2.5 Reports and Moderation',
        blocks: [
          p('Users may report:'),
          ul(['Accounts', 'Businesses', 'Service providers', 'Jobs', 'Reviews', 'Comments', 'Other content']),
          p('Submitting a report does not automatically establish that a violation occurred.'),
          p('ABN administrators may review:'),
          ul([
            'The report reason',
            'Reported content',
            'Relevant account information',
            'Available activity records',
            'Previous violations',
            'Supporting information',
          ]),
          p('Depending on the circumstances, ABN may:'),
          ul([
            'Take no action.',
            'Request additional information.',
            'Remove content.',
            'Issue a warning.',
            'Temporarily restrict an account.',
            'Temporarily suspend an account.',
            'Permanently suspend an account.',
          ]),
          p('If an investigation determines that no violation occurred, applicable restrictions may be removed.'),
        ],
      },
      {
        heading: '2.6 Business Review',
        blocks: [
          p('Businesses submitted to ABN are subject to administrative review.'),
          p('Submission does not guarantee approval.'),
          p('ABN may reject a listing if it:'),
          ul([
            'Contains inaccurate information.',
            'Is incomplete.',
            'Violates ABN policy.',
            'Appears fraudulent.',
            'Falls within a prohibited category.',
            'Contains inappropriate content.',
            'Cannot reasonably be verified.',
            'Creates a safety or legal concern.',
          ]),
          p('Approval does not mean ABN guarantees or certifies the business.'),
        ],
      },
      {
        heading: '2.7 Information Sharing',
        blocks: [
          p('ABN does not sell users’ personal information for money.'),
          p('Information may be shared with service providers when reasonably necessary to operate ABN, including providers of:'),
          ul([
            'Hosting',
            'Database infrastructure',
            'Authentication',
            'Email delivery',
            'Subscription processing',
            'Security',
            'Technical support',
          ]),
          p('ABN may also disclose information where reasonably necessary to:'),
          ul([
            'Comply with applicable law.',
            'Respond to valid legal requests.',
            'Investigate fraud.',
            'Protect users.',
            'Enforce our Terms.',
            'Protect the security of ABN.',
          ]),
        ],
      },
      {
        heading: '2.8 External Email and WhatsApp',
        blocks: [
          p('ABN may allow users to contact businesses or service providers using external email or WhatsApp.'),
          p('Once you leave ABN and communicate through a third-party service, that service’s privacy practices and terms may apply.'),
          p('ABN does not control private conversations taking place outside the ABN platform.'),
        ],
      },
      {
        heading: '2.9 Payments',
        blocks: [
          p('Paid memberships purchased through Apple or Google may be processed by the applicable platform.'),
          p('ABN generally does not receive complete credit/debit card details from those platforms.'),
          p('We may receive information necessary to manage your entitlement, such as:'),
          ul([
            'Subscription type',
            'Subscription status',
            'Purchase identifier',
            'Renewal status',
            'Expiration status',
          ]),
        ],
      },
      {
        heading: '2.10 Data Security',
        blocks: [
          p('ABN uses reasonable administrative and technical safeguards designed to protect information.'),
          p('However, no online service can guarantee absolute security.'),
          p('Users are responsible for keeping their password, email account, device, and OTP codes secure.'),
          p('Never provide an OTP or password to another person.'),
        ],
      },
      {
        heading: '2.11 Minimum Age',
        blocks: [
          p('ABN is intended for users 13 years of age or older.'),
          p('Users under 13 may not create an ABN account.'),
          p('Business owners and service providers purchasing paid memberships must be 18 years or older and legally capable of entering into a binding agreement.'),
          p('ABN does not knowingly collect personal information from children under 13.'),
        ],
      },
      {
        heading: '2.12 Account Deletion',
        blocks: [
          p('Users may request permanent deletion through:'),
          ul(['Profile → Settings → Delete Account']),
          p(`ABN also provides an account-deletion page at: ${DELETE_ACCOUNT_URL}`),
          p('When an eligible deletion request is completed:'),
          ul([
            'The account will be deleted.',
            'The public profile will be removed.',
            'Associated business/service-provider profiles will be removed.',
            'Associated personal data will be deleted or anonymized as appropriate.',
            'User-generated content will be deleted or anonymized where required.',
            'Certain records may be retained when reasonably necessary to comply with legal, security, fraud-prevention, tax, accounting, or dispute obligations.',
          ]),
        ],
      },
      {
        heading: '2.13 Changes to Privacy Policy',
        blocks: [
          p('ABN may update this Privacy Policy as our platform, services, technologies, or legal requirements change.'),
          p('The latest version will display an updated effective date.'),
        ],
      },
      {
        heading: '2.14 Privacy Contact',
        blocks: [
          p('For privacy-related questions:'),
          ul([
            `Email: ${SUPPORT_EMAIL}`,
            `Phone: ${SUPPORT_PHONE}`,
            `Location: ${SUPPORT_LOCATION}`,
          ]),
        ],
      },
    ],
  },

  terms: {
    title: 'Terms and Conditions',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Agreement',
        blocks: [
          p(`Effective Date: ${LEGAL_EFFECTIVE_DATE}`),
          p('These Terms and Conditions (“Terms”) govern your access to and use of Ahlebait Network.'),
          p('By creating an account or using ABN, you agree to these Terms.'),
        ],
      },
      {
        heading: '3.1 Eligibility',
        blocks: [
          p('To create an ABN account, you must:'),
          ul([
            'Be at least 13 years old.',
            'Provide accurate information.',
            'Comply with applicable laws.',
            'Follow ABN Community Guidelines.',
          ]),
          p('Paid business and service-provider memberships are limited to persons aged 18 or older.'),
        ],
      },
      {
        heading: '3.2 Account Responsibility',
        blocks: [
          p('Users are responsible for:'),
          ul([
            'Providing accurate information.',
            'Maintaining account security.',
            'Keeping contact information updated.',
            'Protecting passwords and OTP codes.',
            'Activity performed through their accounts.',
          ]),
          p('You may not:'),
          ul([
            'Impersonate another person.',
            'Create fraudulent accounts.',
            'Create accounts to avoid suspension.',
            'Provide intentionally misleading information.',
          ]),
        ],
      },
      {
        heading: '3.3 Business Registration',
        blocks: [
          p('A business account may register one business at a time.'),
          p('A user may not register:'),
          ul([
            'Multiple businesses through one standard business membership.',
            'A business they do not own or have authority to represent.',
            'Duplicate listings.',
            'Fraudulent businesses.',
            'Prohibited businesses.',
          ]),
          p('Every business registration is subject to ABN administrative approval.'),
        ],
      },
      {
        heading: '3.4 Service Provider Registration',
        blocks: [
          p('Service providers must register using the designated Service Provider Membership.'),
          p('A service-provider membership cannot be used to register a business.'),
          p('If a service provider operates a qualifying business and wants a business listing, they must register through the appropriate business membership process.'),
        ],
      },
      {
        heading: '3.5 Business and Service Provider Approval',
        blocks: [
          p('Submission does not guarantee approval.'),
          p('ABN may approve, reject, request corrections, request additional information, remove, or suspend a profile based on compliance with ABN policies.'),
        ],
      },
      {
        heading: '3.6 Password Recovery',
        blocks: [
          p('Users may reset their password through the account-recovery system.'),
          p('ABN may send an OTP or verification link to the registered email address.'),
          p('Users should never share their OTP.'),
        ],
      },
      {
        heading: '3.7 Prohibited Businesses',
        blocks: [
          p('ABN does not permit businesses or services primarily involving:'),
          ul([
            'Alcohol, wine, beer, liquor, or alcoholic beverages.',
            'Adult shops.',
            'Sexually explicit products or services.',
            'Pornography.',
            'Illegal drugs.',
            'Illegal goods or services.',
            'Counterfeit goods.',
            'Illegal weapons.',
            'Fraudulent schemes.',
            'Human exploitation.',
            'Hate/extremist activity.',
            'Other activities prohibited by law or ABN policy.',
          ]),
          p('This alcohol restriction includes all businesses whose offering conflicts with ABN’s alcohol policy, rather than only liquor stores.'),
        ],
      },
      {
        heading: '3.8 Reviews and Comments',
        blocks: [
          p('Users may not submit:'),
          ul([
            'Abusive language.',
            'Threats.',
            'Harassment.',
            'Hate speech.',
            'Discriminatory content.',
            'Sexually explicit material.',
            'Spam.',
            'False reviews.',
            'Personal attacks.',
            'Private personal information.',
            'Fraudulent accusations.',
            'Content unrelated to the listing.',
          ]),
          p('ABN may remove violating content.'),
        ],
      },
      {
        heading: '3.9 Suspension and Termination',
        blocks: [
          p('ABN may investigate suspected violations.'),
          p('Depending on severity, ABN may:'),
          ul([
            'Issue a warning.',
            'Remove content.',
            'Restrict features.',
            'Temporarily suspend an account.',
            'Permanently terminate an account.',
          ]),
          p('Serious violations may result in immediate permanent suspension. These may include:'),
          ul([
            'Fraud.',
            'Serious threats.',
            'Illegal activity.',
            'Repeated harassment.',
            'Impersonation.',
            'Repeated policy violations.',
            'Attempts to bypass suspension.',
            'Dangerous or prohibited activity.',
          ]),
        ],
      },
      {
        heading: '3.10 Appeals',
        blocks: [
          p('Users may appeal moderation decisions.'),
          p('An appeal should include:'),
          ul([
            'Registered email address.',
            'Description of the decision.',
            'Reason for the appeal.',
            'Relevant supporting information.',
          ]),
          p(`Appeals can currently be sent to: ${SUPPORT_EMAIL}`),
          p('Submitting an appeal does not guarantee reversal.'),
        ],
      },
      {
        heading: '3.11 Account and Business Deletion',
        blocks: [
          p('Users may permanently delete their accounts.'),
          p('Once permanently deleted, ABN does not guarantee that the account, business profile, service-provider profile, or associated content can be recovered.'),
          p('Deleting an account does not automatically entitle the user to a refund.'),
        ],
      },
      {
        heading: '3.12 Intellectual Property',
        blocks: [
          p('ABN’s name, logo, software, interface, original graphics, original written material, and brand assets are owned by or licensed to ABN.'),
          p('Users may not copy or commercially exploit ABN intellectual property without authorization.'),
        ],
      },
      {
        heading: '3.13 Platform Availability',
        blocks: [
          p('ABN does not guarantee uninterrupted availability.'),
          p('Temporary interruptions may occur due to:'),
          ul([
            'Maintenance.',
            'Updates.',
            'Security.',
            'Hosting issues.',
            'Technical failures.',
            'Third-party services.',
            'Legal requirements.',
          ]),
        ],
      },
      {
        heading: '3.14 Changes to Terms',
        blocks: [
          p('ABN may modify these Terms as the platform develops.'),
          p('Material changes may be communicated through the app, website, or email where appropriate.'),
        ],
      },
    ],
  },

  guidelines: {
    title: 'Community Guidelines',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Connect • Collaborate • Grow',
        blocks: [
          p('ABN exists to create a respectful environment where members of the Shia community can discover and support businesses, find services, discover opportunities, and grow together.'),
        ],
      },
      {
        heading: 'Be Respectful',
        blocks: [
          p('ABN does not permit:'),
          ul([
            'Abusive comments.',
            'Insults.',
            'Threats.',
            'Harassment.',
            'Hate speech.',
            'Sectarian abuse.',
            'Racism.',
            'Sexism.',
            'Religious abuse.',
            'Sexual harassment.',
            'Calls for violence.',
          ]),
          p('Users may disagree respectfully. Personal abuse is not permitted.'),
        ],
      },
      {
        heading: 'Be Honest',
        blocks: [
          p('Users must not:'),
          ul([
            'Create fake businesses.',
            'Create fake profiles.',
            'Post fake jobs.',
            'Submit fake reviews.',
            'Impersonate another person.',
            'Misrepresent qualifications.',
            'Manipulate ratings.',
            'Submit intentionally false reports.',
          ]),
        ],
      },
      {
        heading: 'Business Conduct',
        blocks: [
          p('Businesses should:'),
          ul([
            'Provide accurate information.',
            'Maintain current contact details.',
            'Clearly describe products/services.',
            'Comply with applicable laws.',
            'Treat community members professionally.',
            'Avoid deceptive claims.',
          ]),
        ],
      },
      {
        heading: 'Service Provider Conduct',
        blocks: [
          p('Service providers should:'),
          ul([
            'Accurately describe services.',
            'Be truthful about qualifications.',
            'Provide appropriate contact information.',
            'Avoid misleading claims.',
            'Respect customers.',
            'Follow applicable laws.',
          ]),
        ],
      },
      {
        heading: 'Reviews',
        blocks: [
          p('Reviews should:'),
          ul([
            'Reflect genuine experiences.',
            'Remain relevant.',
            'Be respectful.',
            'Avoid private information.',
            'Avoid discriminatory language.',
          ]),
          p('A business cannot have a legitimate negative review removed simply because it is negative.'),
        ],
      },
      {
        heading: 'Jobs',
        blocks: [
          p('Job listings must:'),
          ul([
            'Represent genuine opportunities.',
            'Provide accurate information.',
            'Clearly identify the hiring business.',
            'Follow applicable employment laws.',
            'Not request unlawful payments.',
            'Not promote scams.',
            'Not unnecessarily request sensitive personal information.',
          ]),
          p('Employers must comply with applicable U.S. equal-employment and anti-discrimination laws.'),
        ],
      },
      {
        heading: 'Report Violations',
        blocks: [
          p('Users can report content they reasonably believe violates ABN policies.'),
          p('Misuse of reporting to attack competitors or other users may itself result in enforcement.'),
        ],
      },
    ],
  },

  subscription: {
    title: 'Subscription Terms',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'ABN Business Membership',
        blocks: [
          p('Price: US$25/month'),
          p('Eligible new business accounts receive a 2-month introductory free trial.'),
          p('After the trial, the membership becomes a paid monthly subscription unless cancelled before the applicable renewal deadline.'),
          p('The Business Membership allows:'),
          ul([
            'One business listing.',
            'Business profile management.',
            'Business visibility.',
            'Hiring features.',
            'Job posting.',
            'Other business features made available by ABN.',
          ]),
        ],
      },
      {
        heading: 'ABN Service Provider Membership',
        blocks: [
          p('Price: US$15/month'),
          p('Eligible new service providers receive a 2-month introductory free trial.'),
          p('After the trial, the membership becomes a paid monthly subscription unless cancelled before the applicable renewal deadline.'),
          p('Membership provides:'),
          ul([
            'One service-provider profile.',
            'Service description.',
            'Contact information.',
            'Visibility within service searches.',
            'Other service-provider features offered by ABN.',
          ]),
        ],
      },
      {
        heading: 'Automatic Renewal',
        blocks: [
          p('Where subscriptions are purchased through Apple or Google:'),
          ul([
            'The subscription automatically renews unless cancelled.',
            'Payment is charged through the applicable store account.',
            'Renewal occurs according to the store’s subscription rules.',
            'Users can manage subscriptions through the applicable store.',
          ]),
        ],
      },
      {
        heading: 'Cancellation',
        blocks: [
          p('Users may cancel at any time through the applicable subscription-management system.'),
          p('Cancellation normally prevents future renewal.'),
          p('Deleting ABN from your phone does not cancel the subscription.'),
          p('Deleting your ABN account may also not automatically cancel the underlying App Store/Google Play subscription.'),
          p('Users should cancel their subscription before deleting their ABN account.'),
        ],
      },
      {
        heading: 'Refunds',
        blocks: [
          p('Subscription payments are generally subject to the applicable Apple App Store or Google Play refund rules when purchased through those platforms.'),
          p('The following do not automatically guarantee a refund:'),
          ul([
            'Deleting a business.',
            'Deleting an account.',
            'Not using the service.',
            'Cancellation after billing.',
            'Temporary suspension.',
            'Permanent suspension resulting from policy violations.',
          ]),
          p('Refund requests will be handled according to applicable store rules, law, and circumstances.'),
        ],
      },
      {
        heading: 'Expired Subscription',
        blocks: [
          p('When a Business or Service Provider Membership expires:'),
          ul([
            'The profile becomes hidden.',
            'It is not immediately permanently deleted.',
            'Paid functionality may be disabled.',
          ]),
          p('If an eligible subscription is restored, ABN may restore the profile, subject to compliance with ABN policies.'),
        ],
      },
    ],
  },

  businessTerms: {
    title: 'Business & Service Provider Terms',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Independent Users',
        blocks: [
          p('Business owners and service providers are independent users of ABN.'),
          p('ABN does not guarantee:'),
          ul([
            'Business quality.',
            'Service quality.',
            'Licensing.',
            'Qualifications.',
            'Pricing.',
            'Availability.',
            'Customer satisfaction.',
            'Insurance.',
            'Safety.',
            'Accuracy of every statement.',
          ]),
          p('Administrative approval means that ABN has accepted a listing onto the platform. It does not mean ABN certifies, guarantees, endorses, or assumes responsibility for that business or provider.'),
          p('Users should conduct appropriate checks before:'),
          ul([
            'Hiring someone.',
            'Purchasing a service.',
            'Entering an agreement.',
            'Making a payment.',
            'Sharing sensitive information.',
          ]),
          p('Businesses and service providers remain responsible for complying with applicable:'),
          ul([
            'Licensing requirements.',
            'Tax requirements.',
            'Employment laws.',
            'Consumer laws.',
            'Professional regulations.',
            'Insurance requirements.',
          ]),
        ],
      },
    ],
  },

  jobDisclaimer: {
    title: 'Job Disclaimer',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Job Listings on ABN',
        blocks: [
          p('ABN provides businesses with a platform to advertise employment opportunities.'),
          p('ABN is not the employer.'),
          p('ABN does not guarantee:'),
          ul([
            'Employment.',
            'Interviews.',
            'Job availability.',
            'Employer legitimacy.',
            'Salary.',
            'Working conditions.',
            'Benefits.',
            'Hiring decisions.',
          ]),
          p('Users currently apply for jobs through the email address provided by the hiring business.'),
          p('ABN does not currently process job applications or CVs through an internal application system.'),
          p('Once information is sent through external email, it is subject to the recipient’s and email provider’s practices.'),
          p('Applicants should never provide:'),
          ul([
            'Passwords.',
            'OTP codes.',
            'Banking passwords.',
            'Credit/debit card PINs.',
            'Unnecessary sensitive documents.',
          ]),
          p('Users should report suspicious job listings to ABN.'),
        ],
      },
    ],
  },

  reporting: {
    title: 'Reporting & Appeals',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Reporting',
        blocks: [
          p('ABN provides reporting tools to help maintain a safe community.'),
          p('Users may report:'),
          ul(['Businesses.', 'Service providers.', 'Jobs.', 'Reviews.', 'Comments.', 'Accounts.']),
        ],
      },
      {
        heading: 'What Happens After a Report?',
        blocks: [
          p('ABN administrators review available information.'),
          p('A report does not automatically mean the reported user has violated policy.'),
          p('Depending on severity and evidence, ABN may:'),
          ul([
            'Dismiss the report.',
            'Request more information.',
            'Remove content.',
            'Issue a warning.',
            'Temporarily restrict the account.',
            'Temporarily suspend the account.',
            'Permanently terminate the account.',
          ]),
        ],
      },
      {
        heading: 'Appeals',
        blocks: [
          p('Users who believe enforcement was incorrect may appeal.'),
          p('Send:'),
          ul([
            'Your account email.',
            'Explanation of what happened.',
            'Reason you believe the decision was incorrect.',
            'Relevant supporting information.',
          ]),
          p(`to: ${SUPPORT_EMAIL}`),
          p('ABN will review appeals and may uphold, modify, or reverse a decision.'),
        ],
      },
    ],
  },

  deletion: {
    title: 'Account Deletion',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Delete Your ABN Account',
        blocks: [
          p('Users may permanently delete their account through:'),
          ul(['Profile → Settings → Delete Account']),
          p(`You may also visit: ${DELETE_ACCOUNT_URL}`),
        ],
      },
      {
        heading: 'Before Deleting',
        blocks: [
          p('Account deletion is permanent.'),
          p('After deletion:'),
          ul([
            'Your user account will be removed.',
            'Your public profile will be removed.',
            'Your business/service-provider profile will be removed.',
            'Associated personal information will be deleted or anonymized as appropriate.',
            'User-generated content will be handled according to applicable policy and legal requirements.',
            'ABN may retain limited information where legally necessary.',
          ]),
        ],
      },
      {
        heading: 'Important Subscription Notice',
        blocks: [
          p('Deleting your ABN account may not automatically cancel an active Apple or Google subscription.'),
          p('Cancel the subscription through the applicable store before deleting your account.'),
        ],
      },
    ],
  },

  faq: {
    title: 'FAQ',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'What is ABN?',
        blocks: [
          p('ABN stands for Ahlebait Network. It is a U.S.-based community platform connecting members of the Shia community with businesses, service providers, and employment opportunities.'),
        ],
      },
      {
        heading: 'Is ABN a nonprofit?',
        blocks: [
          p('No. ABN is an independently operated, community-focused platform and is not represented as a nonprofit or tax-exempt organization.'),
        ],
      },
      {
        heading: 'Where is ABN based?',
        blocks: [p(`ABN is based in ${SUPPORT_LOCATION}.`)],
      },
      {
        heading: 'Where is ABN available?',
        blocks: [
          p('ABN is initially launching in the United States, with plans to potentially expand internationally.'),
        ],
      },
      {
        heading: 'Who can join ABN?',
        blocks: [p('ABN is primarily intended for members of the Shia community.')],
      },
      {
        heading: 'What is the minimum age?',
        blocks: [
          p('Users must be at least 13 years old.'),
          p('Paid Business and Service Provider Memberships require the account holder to be at least 18 years old.'),
        ],
      },
      {
        heading: 'Can a non-Shia-owned business register?',
        blocks: [
          p('Yes. A business does not necessarily need to be Shia-owned if it genuinely serves the Shia community and complies with ABN policies.'),
        ],
      },
      {
        heading: 'Is ABN free?',
        blocks: [
          p('General community features may be available without a paid business/service-provider membership.'),
          p('Businesses and service providers use paid memberships after the applicable introductory trial.'),
        ],
      },
      {
        heading: 'How much is Business Membership?',
        blocks: [p('US$25 per month, after the applicable two-month introductory free trial.')],
      },
      {
        heading: 'How much is Service Provider Membership?',
        blocks: [p('US$15 per month, after the applicable two-month introductory free trial.')],
      },
      {
        heading: 'Can one user register multiple businesses?',
        blocks: [p('The current Business Membership allows one business listing at a time.')],
      },
      {
        heading: 'Can a service provider register a business?',
        blocks: [
          p('Not through the Service Provider Membership. Business registration requires the appropriate Business Membership.'),
        ],
      },
      {
        heading: 'Is my business automatically approved?',
        blocks: [p('No. Business submissions are reviewed by ABN administrators before publication.')],
      },
      {
        heading: 'What happens if my business is rejected?',
        blocks: [
          p('ABN may provide a reason or request corrections where appropriate. You may contact support if you believe a decision was incorrect.'),
        ],
      },
      {
        heading: 'What happens if my subscription expires?',
        blocks: [
          p('Your paid profile becomes hidden and paid functionality may be disabled. Your profile is not immediately permanently deleted.'),
        ],
      },
      {
        heading: 'Can I cancel my subscription?',
        blocks: [
          p('Yes. Manage your subscription through the applicable Apple or Google subscription-management system.'),
        ],
      },
      {
        heading: 'Does deleting the app cancel my subscription?',
        blocks: [p('No.')],
      },
      {
        heading: 'Will I get a refund if I delete my account?',
        blocks: [p('Not automatically. Refunds are subject to applicable store rules, law, and circumstances.')],
      },
      {
        heading: 'How do I reset my password?',
        blocks: [
          p('Select Forgot Password. ABN will use its account-recovery process, which may include an OTP or verification email.'),
        ],
      },
      {
        heading: 'Does ABN collect my GPS location?',
        blocks: [p('No. ABN does not currently collect precise GPS location.')],
      },
      {
        heading: 'Can I message people inside ABN?',
        blocks: [
          p('No. ABN currently does not provide direct in-app messaging.'),
          p('Businesses and service providers may provide approved external contact methods such as email or WhatsApp.'),
        ],
      },
      {
        heading: 'Can I apply for jobs?',
        blocks: [
          p('Yes. Eligible job listings provide hiring information and an email address through which users can apply.'),
        ],
      },
      {
        heading: 'Does ABN guarantee jobs?',
        blocks: [p('No. ABN provides job-listing functionality but does not guarantee interviews or employment.')],
      },
      {
        heading: 'Can I leave reviews?',
        blocks: [
          p('Where the review feature is available, users may submit genuine and respectful reviews.'),
        ],
      },
      {
        heading: 'Can businesses remove negative reviews?',
        blocks: [
          p('Not merely because the review is negative. Businesses may report reviews that violate ABN policy.'),
        ],
      },
      {
        heading: 'What happens when I report someone?',
        blocks: [
          p('ABN administrators review the report and available information. Depending on the findings, ABN may take no action, remove content, issue a warning, temporarily restrict an account, or permanently terminate an account.'),
        ],
      },
      {
        heading: 'Can I appeal a suspension?',
        blocks: [p('Yes. Contact ABN support with your account information and explanation.')],
      },
      {
        heading: 'How do I delete my account?',
        blocks: [
          p('Use Profile → Settings → Delete Account, or visit the account-deletion page:'),
          p(DELETE_ACCOUNT_URL),
        ],
      },
    ],
  },

  contact: {
    title: 'Contact Support',
    updated: LEGAL_EFFECTIVE_DATE,
    sections: [
      {
        heading: 'Need Help?',
        blocks: [
          p('ABN support can assist with:'),
          ul([
            'Account access.',
            'Password recovery.',
            'Business registration.',
            'Service-provider registration.',
            'Business approval.',
            'Job listings.',
            'Reports.',
            'Appeals.',
            'Subscriptions.',
            'Account deletion.',
            'Technical issues.',
            'Privacy requests.',
          ]),
        ],
      },
      {
        heading: 'Contact',
        blocks: [
          p('Ahlebait Network (ABN)'),
          ul([
            `Location: ${SUPPORT_LOCATION}`,
            `Phone: ${SUPPORT_PHONE}`,
            `Email: ${SUPPORT_EMAIL}`,
          ]),
        ],
      },
    ],
  },
};
