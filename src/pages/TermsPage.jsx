import LegalPage from "../components/LegalPage";

const COMPANY = "Jha Builders & Suppliers Private Limited";
const EMAIL = "jhabuilders.team@gmail.com";
const PHONE = "+91-9547482059";

const sections = [
  {
    id: "acceptance",
    heading: "Acceptance of These Terms",
    body: [
      `This website is owned and operated by ${COMPANY}. By accessing or using it, you agree to these Terms of Use.`,
      "If you do not accept these terms, please stop using the website.",
    ],
  },
  {
    id: "about-the-site",
    heading: "About This Website",
    body: [
      "This website is an information source about our company, our completed and ongoing projects, our plant and equipment, and the services we offer.",
      "It is not a platform for placing orders or making payments. Nothing on this website is an offer capable of acceptance, and no contract comes into existence until it is agreed separately in writing and signed by both parties.",
    ],
  },
  {
    id: "enquiries",
    heading: "Enquiries and Quotations",
    body: [
      "When you send an enquiry through this website, you agree that:",
      {
        list: [
          "The details you provide are accurate and are your own, or that you are authorised to provide them",
          "An enquiry does not oblige us to take on the work, and does not oblige you to appoint us",
          "Any indication of scope, cost or timeline given in reply is an estimate until confirmed in a signed agreement",
          "We may contact you using the details you provide in order to answer your enquiry",
        ],
      },
    ],
  },
  {
    id: "accounts",
    heading: "Accounts",
    body: [
      "Some parts of this website require an account. If you create one, you are responsible for keeping your password confidential and for everything done through your account.",
      "Tell us promptly if you believe someone else has gained access to your account. We may suspend or close an account that is being misused.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "Acceptable Use",
    body: [
      "You agree not to:",
      {
        list: [
          "Use the website for any unlawful purpose, or in a way that could damage or overload it",
          "Attempt to gain unauthorised access to any part of the website, its server, or our administration panel",
          "Submit false enquiries, spam, or another person's details without their permission",
          "Copy, scrape or republish material from this website for commercial use without our written permission",
        ],
      },
    ],
  },
  {
    id: "intellectual-property",
    heading: "Intellectual Property",
    body: [
      `All content on this website — including text, page design, our logo, and photographs of our projects, plant and equipment — belongs to ${COMPANY} or is used with permission, and is protected by applicable law.`,
      "You may view and print pages for your own reference or to evaluate working with us. Any other use, including reproduction or redistribution, requires our written permission.",
      "Client logos and emblems shown on this website remain the property of their respective owners and are displayed only to identify projects we have carried out.",
    ],
  },
  {
    id: "accuracy",
    heading: "Accuracy of Information",
    body: [
      "We take care to keep the information on this website correct and current, but we do not warrant that it is complete, accurate or up to date at all times.",
      "Project descriptions, photographs, capacity figures and equipment lists are provided for general information. Specifications and availability may change. Please confirm any detail with us in writing before relying on it.",
    ],
  },
  {
    id: "third-party-links",
    heading: "Third-Party Links and Content",
    body: [
      "This website includes embedded content and links to third-party services, such as maps and video. We do not control those services and are not responsible for their content, availability or practices.",
      "A link from this website is not an endorsement of the linked site.",
    ],
  },
  {
    id: "liability",
    heading: "Limitation of Liability",
    body: [
      "The website is provided on an 'as is' and 'as available' basis. We do not guarantee that it will be uninterrupted or free from errors.",
      "To the extent permitted by law, we are not liable for any indirect or consequential loss, or for any loss of business, profit or data, arising from your use of this website or from reliance on information published on it.",
      "Nothing in these terms limits any liability that cannot be limited under applicable law.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to the Website and Terms",
    body: [
      "We may change, suspend or withdraw any part of the website at any time, and we may amend these terms. Changes take effect once published on this page, and the date at the top will be updated.",
      "Continuing to use the website after a change means you accept the revised terms.",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing Law",
    body: [
      "These terms are governed by the laws of India. The courts at Kolkata, West Bengal shall have exclusive jurisdiction over any dispute arising out of or relating to this website or these terms.",
    ],
  },
  {
    id: "contact",
    heading: "Contact Us",
    body: [
      "For any question about these terms, please contact:",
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

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of"
      accent="Use"
      crumb="Terms of Use"
      intro="The terms on which we make this website available to you."
      updated="22 July 2026"
      sections={sections}
    />
  );
}
