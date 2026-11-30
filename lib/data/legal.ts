import { COMMON } from "./common";

export const PRIVACY_LAST_MODIFIED = "2026-11-30";
export const TERMS_LAST_MODIFIED = "2026-11-27";

// Privacy policy
export const PRIVACY_PAGE_COPY = {
  title: COMMON.pages.privacy,
  metadataDescription: "Read the Simpluxe Privacy Policy regarding client data protection, confidentiality, and technical information security standards.",
  lastUpdated: "Last updated: November 30, 2026",
  introductionHeading: "1. Introduction",
  introduction: "At Simpluxe, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.",
  collectionHeading: "2. Information We Collect",
  collectionDescription: "We may collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and Services, when you participate in activities on the Website or otherwise when you contact us.",
  personalAndContactData: "Personal and Contact Data",
  credentialsAndAuthenticationData: "Credentials and Authentication Data",
  paymentData: "Payment Data",
  usageHeading: "3. How We Use Your Information",
  usageDescription: "We use personal information collected via our Website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.",
  analyticsHeading: "4. Analytics and Cookies",
  analyticsDescription: "With your permission, we use Google Analytics 4 to understand page visits and interactions such as service, article, portfolio, contact-channel, call-to-action, and successful enquiry events. Analytics is disabled until you accept analytics cookies. We do not send names, email addresses, phone numbers, enquiry contents, or other contact-form data to Google Analytics.",
  vercelAnalyticsDescription: "Separately, the production website uses Vercel Web Analytics and Speed Insights for technical page-view and web-performance measurements. These Vercel services operate independently of the Google Analytics preference and do not receive the contact details or enquiry message submitted through our lead form.",
  analyticsControls: "You can accept, decline, or withdraw analytics consent at any time using the Cookie settings control. Google may process analytics data according to its own privacy terms and retention settings configured for our Analytics property.",
  contactHeading: "5. Contact Us",
  contactIntroduction: "If you have questions or comments about this notice, please ",
  emailUsAt: "email us at ",
  contactUs: "contact us",
  contactSuffix: ".",
} as const;

export const TERMS_PAGE_COPY = {
  title: COMMON.pages.terms,
  metadataDescription: "Review the Simpluxe Terms of Service covering technical development agreements, milestone delivery, and project terms.",
  lastUpdated: "Last updated: November 27, 2026",
  agreementHeading: "1. Agreement to Terms",
  agreementDescription: "These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity (\"you\") and Simpluxe (\"we,\" \"us\" or \"our\"), concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.",
  propertyHeading: "2. Intellectual Property Rights",
  propertyDescription: "Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site and the trademarks, service marks, and logos contained therein are owned or controlled by us or licensed to us.",
  representationsHeading: "3. User Representations",
  representationsDescription: "By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary.",
  modificationsHeading: "4. Modifications and Interruptions",
  modificationsDescription: "We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice. However, we have no obligation to update any information on our Site.",
} as const;
