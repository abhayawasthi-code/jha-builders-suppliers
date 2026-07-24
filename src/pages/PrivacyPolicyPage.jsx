import LegalPage from "../components/LegalPage";

const COMPANY = "Jha Builders & Suppliers Private Limited";
const EMAIL = "jhabuilders.team@gmail.com";
const PHONE = "+91-9547482059";

// Written against what this site actually does: a public enquiry form, an
// account login, and an internal admin panel. Nothing here describes tracking
// or advertising, because the site runs none.
const sections = [
  {
    id: "introduction",
    heading: "Introduction",
    body: [
      `${COMPANY} ("we", "us", "our") operates this website. This policy explains what personal information we collect through it, why we collect it, and what we do with it.`,
      "By using this website or sending us an enquiry, you agree to the handling of your information as described here. If you do not agree, please do not submit your details through the site.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "Information We Collect",
    body: [
      "We only collect information that you enter yourself. When you submit an enquiry through a contact form on this site, we receive:",
      {
        list: [
          "Your name",
          "Your email address",
          "Your phone number, if you choose to provide it",
          "The subject and message you write",
          "Which of our contact forms the enquiry came from",
        ],
      },
      "If you create an account on this website, we also store the name, email address and password you register with. Passwords are never stored in readable form — they are hashed before being saved.",
      "We do not ask for, and do not want, payment card details, identity documents, or any sensitive personal information through this website.",
    ],
  },
  {
    id: "how-we-use-it",
    heading: "How We Use Your Information",
    body: [
      "Your information is used for a small number of clearly defined purposes:",
      {
        list: [
          "To read and reply to the enquiry you sent us",
          "To contact you about a project, quotation or service you asked about",
          "To keep a record of enquiries so our team can follow up properly",
          "To let you sign in, if you have created an account",
        ],
      },
      "We do not use your details for automated advertising, and we do not build marketing profiles from them.",
    ],
  },
  {
    id: "sharing",
    heading: "Sharing and Disclosure",
    body: [
      "We do not sell, rent or trade your personal information.",
      "Your information may be handled by the service providers that run this website for us — for example our website hosting provider and our database provider. They process the data only so that the website can function, and are not permitted to use it for their own purposes.",
      "We may disclose information where we are required to do so by law, by a court, or by a government authority, or where it is necessary to establish or defend a legal claim.",
    ],
  },
  {
    id: "storage-and-security",
    heading: "Storage and Security",
    body: [
      "Enquiries and account records are stored in a managed database and are reachable only through our password-protected administration panel.",
      "We take reasonable technical and organisational measures to protect your information. However, no method of transmission over the internet or method of electronic storage is completely secure, and we cannot guarantee absolute security.",
      "We keep enquiry records for as long as we need them to respond to you and to maintain a reasonable business record. You may ask us to delete your enquiry sooner.",
    ],
  },
  {
    id: "your-rights",
    heading: "Your Rights",
    body: [
      "You may contact us at any time to:",
      {
        list: [
          "Ask what personal information of yours we hold",
          "Ask us to correct information that is wrong or out of date",
          "Ask us to delete your enquiry or account",
          "Withdraw your consent to us contacting you",
        ],
      },
      `To make any of these requests, write to us at ${EMAIL}. We will respond within a reasonable period.`,
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and Local Storage",
    body: [
      "This website does not use advertising or analytics cookies, and it does not track you across other websites.",
      "If you sign in, we store a sign-in token in your browser's local storage so that you stay signed in while you use the site. Clearing your browser data removes it. Nothing in that token is shared with third parties.",
    ],
  },
  {
    id: "third-party-content",
    heading: "Third-Party Content",
    body: [
      "Some pages embed content served by third parties — for example a Google Maps location and YouTube project videos. When such content loads, the provider may receive your IP address and set its own cookies, under its own privacy policy rather than ours.",
      "Our website may also link out to other websites. We are not responsible for the content or privacy practices of any website we link to.",
    ],
  },
  {
    id: "children",
    heading: "Children",
    body: [
      "This website is intended for businesses and adults enquiring about construction services. It is not directed at children, and we do not knowingly collect personal information from anyone under 18.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to This Policy",
    body: [
      "We may update this policy from time to time. When we do, we will change the date shown at the top of this page. Please review it occasionally so you are aware of how we handle your information.",
    ],
  },
  {
    id: "contact",
    heading: "Contact Us",
    body: [
      "If you have any question about this policy or about how your information is handled, please get in touch:",
      {
        list: [
          `${COMPANY}`,
          "Construction Office — Pelican Residency, Pubali Garden, Ramchandrapur, Kolkata 700103, West Bengal",
          "Registered Office — Ganesh Jha Market Complex, Kushmandi, Dakshin Dinajpur 733132, West Bengal",
          `Email — ${EMAIL}`,
          `Phone — ${PHONE}`,
        ],
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy"
      accent="Policy"
      crumb="Privacy Policy"
      intro="How we handle the information you share with us through this website."
      updated="22 July 2026"
      sections={sections}
    />
  );
}
