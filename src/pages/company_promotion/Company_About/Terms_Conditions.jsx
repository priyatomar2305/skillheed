// import { Building2, MapPin, Phone } from "lucide-react";
// import React from "react";

// const Section = ({ title, text }) => (
//   <div>
//     <h3 className="text-2xl text-gray-800 font-semibold">{title}</h3>
//     <p className="text-gray-500 mt-2 text-sm whitespace-pre-wrap select-none">
//       {text}
//     </p>
//   </div>
// );

// export default function Terms_Conditions() {
//   const acceptance = `By using Skillheed, you acknowledge that you have read, understood, and agree to these Terms, along with our Privacy Policy. If you do not agree, please do not use our Platform.`;

//   const eligibility = `To use Skillheed, you must:
// - Be at least 18 years old or have parental/guardian consent if under 18.
// - Provide accurate and complete registration details.
// - Comply with all applicable laws and regulations.`;

//   const userAccounts = `You are responsible for maintaining the confidentiality of your account and password.
// You agree not to share your login credentials with others.
// Skillheed reserves the right to suspend or terminate accounts that violate these Terms.`;

//   const servicesOffered = `Skillheed provides various services, including but not limited to:
// - Online recruitment solutions
// - Hackathons, quizzes, and assessments
// - Learning management system (LMS)
// - Mentorship and community engagement
// - Marketplace for institutes and courses
// These services may be modified, updated, or discontinued at any time.`;

//   const userConduct = `By using Skillheed, you agree not to:
// - Violate any laws or regulations.
// - Post or share harmful, offensive, or illegal content.
// - Engage in fraudulent activities.
// - Interfere with or disrupt our Platform’s functionality.
// - Attempt to access unauthorized areas of the Platform.`;

//   const contentOwnership = `Skillheed owns all intellectual property rights related to its services, trademarks, and content.
// Users retain ownership of content they upload but grant Skillheed a non-exclusive license to use, display, and distribute such content.
// Unauthorized copying, distribution, or modification of Skillheed’s content is prohibited.`;

//   const payments = `Some Skillheed services may require payment or subscriptions.
// Fees and pricing details will be disclosed at the time of purchase.
// Refunds and cancellations will be governed by our Refund Policy.`;

//   const dataProtection = `Skillheed collects and processes personal data in accordance with our Privacy Policy. By using our Platform, you consent to such data collection and usage.`;

//   const thirdParty = `Skillheed may integrate with third-party services (e.g., payment gateways, learning tools). We are not responsible for third-party service failures or liabilities.`;

//   const communityGuidelines = `Respectful communication is expected.
// No harassment, hate speech, or discrimination is allowed.
// Violations may lead to suspension or banning from the Platform.`;

//   const termination = `Skillheed reserves the right to terminate or suspend user accounts in cases of:
// - Violation of these Terms
// - Fraudulent or illegal activity
// - Misuse of the Platform
// Users can also deactivate their accounts by contacting support.`;

//   const disclaimers = `Skillheed provides services "as is" without warranties of any kind.
// We are not liable for any losses, damages, or service interruptions.
// Users are responsible for verifying information before acting on it.`;

//   const modifications = `Skillheed may update these Terms from time to time. Continued use of the Platform after updates constitutes acceptance of the new Terms.`;

//   const governingLaw = `These Terms are governed by the laws of [Country/State]. Any disputes shall be resolved through arbitration or courts in [Jurisdiction].`;

//   return (
//     <div className="flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row w-full max-w-6xl items-center justify-between mt-8 gap-6">
//         <div className="w-full md:w-1/2">
//           <h1 className="text-3xl font-bold">
//             Skillheed Terms of Service (ToS)
//           </h1>
//           <p className="text-gray-600 mt-2 text-sm">
//             Welcome to Skillheed! These Terms of Service ("Terms") govern your
//             use of our platform, including our website, mobile application, and
//             services (collectively, the "Platform"). By accessing or using
//             Skillheed, you agree to comply with these Terms.
//           </p>
//         </div>
//         <img
//           src="https://res.cloudinary.com/dkoigiy5u/image/upload/v1744970026/oihg_ybx1mp.png"
//           alt="Illustration"
//           className="w-full md:w-1/2 max-h-[200px] object-contain"
//         />
//       </div>

//       {/* Terms Content */}
//       <div className="bg-white w-full mt-8">
//         <div className="max-w-6xl mx-auto space-y-8 text-gray-800 px-4 sm:px-0">
//           <Section title="1. Acceptance of Terms" text={acceptance} />
//           <Section title="2. Eligibility" text={eligibility} />
//           <Section title="3. User Accounts" text={userAccounts} />
//           <Section title="4. Services Offered" text={servicesOffered} />
//           <Section title="5. User Conduct" text={userConduct} />
//           <Section
//             title="6. Content Ownership & Intellectual Property"
//             text={contentOwnership}
//           />
//           <Section title="7. Payments & Subscription Plans" text={payments} />
//           <Section title="8. Data Protection & Privacy" text={dataProtection} />
//           <Section title="9. Third-Party Services" text={thirdParty} />
//           <Section
//             title="10. Community Guidelines"
//             text={communityGuidelines}
//           />
//           <Section title="11. Termination & Suspension" text={termination} />
//           <Section
//             title="12. Disclaimers & Liability Limitations"
//             text={disclaimers}
//           />
//           <Section title="13. Modifications to Terms" text={modifications} />
//           <Section
//             title="14. Governing Law & Dispute Resolution"
//             text={governingLaw}
//           />
//         </div>
//       </div>

//       {/* Contact Section */}
//       <div className="bg-white py-12 w-full">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//           <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center md:text-left">
//             Contact us
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {/* Inquiries Card */}
//             <div className="bg-blue-50 rounded-lg p-6 space-y-4">
//               <div className="flex items-center space-x-2">
//                 <span className="text-2xl">
//                   <Phone />
//                 </span>
//                 <h3 className="text-xl font-bold text-gray-800">Inquiries</h3>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">Partnerships-</p>
//                 <a
//                   href="mailto:partner@skillheed.com"
//                   className="text-blue-600"
//                 >
//                   partner@skillheed.com
//                 </a>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">Sales Inquiries-</p>
//                 <a href="mailto:sales@skillheed.com" className="text-blue-600">
//                   sales@skillheed.com
//                 </a>
//                 <p className="text-gray-600">+91 9560994962</p>
//                 <p className="text-gray-600">
//                   (Monday to Friday, 9 AM to 6 PM)
//                 </p>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">
//                   Helpdesk and general queries-
//                 </p>
//                 <a
//                   href="mailto:support@skillheed.com"
//                   className="text-blue-600"
//                 >
//                   support@skillheed.com
//                 </a>
//               </div>
//             </div>

//             {/* Address Card */}
//             <div className="bg-blue-50 rounded-lg p-6 space-y-4">
//               <div className="flex items-center space-x-2">
//                 <span className="text-2xl">
//                   <MapPin />
//                 </span>
//                 <h3 className="text-xl font-bold text-gray-800">
//                   Our Addresses
//                 </h3>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">Delhi Office-</p>
//                 <p className="text-gray-600">
//                   Skillheed, B-50, Naharpur Market, Rohini Sec-7, New Delhi -
//                   110085
//                 </p>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">
//                   Registered Office-
//                 </p>
//                 <p className="text-gray-600">
//                   Skillheed c/o NICKICON Information Technology Pvt Ltd, Rohini
//                   Sec-7, New Delhi - 110085
//                 </p>
//               </div>
//             </div>

//             {/* Company Info */}
//             <div className="bg-blue-50 rounded-lg p-6 space-y-4">
//               <div className="flex items-center space-x-2">
//                 <span className="text-2xl">
//                   <Building2 />
//                 </span>
//                 <h3 className="text-xl font-bold text-gray-800">Company</h3>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">Company Name-</p>
//                 <p className="text-gray-600">
//                   NICKICON Information Technology Pvt. Ltd.
//                 </p>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">GST Number-</p>
//                 <p className="text-gray-600">0RRRJIG66C1ZP</p>
//               </div>
//               <div>
//                 <p className="text-gray-600 font-semibold">PAN Number-</p>
//                 <p className="text-gray-600">PANIN366C</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



// TermsAndConditions.jsx
import React, { useState } from "react";
import { FileText, ChevronDown, ChevronUp } from "lucide-react";

const sections = [
  {
    id: "introduction",
    title: "1. Introduction & Acceptance",
    content: `Welcome to Skillheed, a comprehensive EdTech and hiring platform operated by Nickicon Information Technology Private Limited, Delhi, India.

These Terms and Conditions ("Terms") govern your use of the Skillheed platform, including our NEP-compliant LMS, mentorship services, hiring platform, assessment systems, community features, and all associated services.

By accessing or using Skillheed, you agree to be bound by these Terms. If you do not agree, please do not use our services.

Important: These Terms constitute a legally binding agreement. Please read them carefully before using our platform.`,
  },
  {
    id: "userDefinitions",
    title: "2. User Definitions & Eligibility",
    content: `2.1 User Types
● Students: Individuals enrolled in educational courses or assessments
● Teachers/Educators: Professionals providing educational services
● Mentors: Professionals offering guidance and mentorship
● Job Seekers: Individuals seeking employment or internships
● Parents/Guardians: Adults overseeing student accounts
● Schools/Institutes: Educational institutions using our LMS
● Employers: Organizations posting job opportunities

2.2 Eligibility Requirements
● You must be at least 13 years old to use Skillheed
● Users under 18 require verifiable parental or guardian consent
● You must provide accurate and truthful information
● You must have legal capacity to enter into binding agreements
● Educational institutions must have appropriate authorization`,
  },
  {
    id: "ipRights",
    title: "3. Intellectual Property Rights",
    content: `3.1 Skillheed's Intellectual Property
All content, features, and functionality on Skillheed are owned by Nickicon Information Technology Private Limited and protected by Indian and international intellectual property laws.

3.2 User-Generated Content
You retain ownership of content you create and upload. By posting content, you grant Skillheed a worldwide, non-exclusive, royalty-free license to display, distribute, and promote your content and use it for platform improvement and analytics.

3.3 Educational Materials
Licensed educational content remains the property of respective content providers. Use is limited to personal, non-commercial educational purposes unless specified otherwise.`,
  },
  {
    id: "acceptableUse",
    title: "4. Acceptable Use Policy",
    content: `You agree to use Skillheed responsibly and in compliance with all applicable laws. Acceptable use includes:
● Using the platform for legitimate educational and professional purposes
● Maintaining academic integrity in all assessments
● Respecting other users' privacy and rights
● Providing honest and accurate information
● Following community guidelines and professional standards
● Complying with NEP 2020 guidelines (for educational institutions)`,
  },
  {
    id: "prohibitedActivities",
    title: "5. Prohibited Activities",
    content: `The following activities are strictly prohibited:
● Academic Dishonesty: Cheating, plagiarism, or unauthorized collaboration
● Impersonation: Pretending to be another person or entity
● Credential Sharing: Sharing login credentials
● Harassment: Bullying or threatening others
● Data Scraping: Automated extraction of platform data
● Unauthorized Access: Attempting to breach security
● False Information: Misleading profile or job info
● Spam: Unsolicited messages
● Copyright Infringement: Uploading content without rights
● Malicious Code: Viruses, malware
● System Abuse: Overloading servers

Consequences: Violations may result in suspension, termination, and legal action.`,
  },
  {
    id: "userResponsibilities",
    title: "6. User Responsibilities",
    content: `As a Skillheed user, you are responsible for:
● Account Security: Maintain confidentiality of login credentials
● Information Accuracy: Keep all info accurate and current
● Content Compliance: Ensure content doesn't violate laws
● Reporting Violations: Notify us of abuse or misconduct
● Device Security: Ensure adequate security on devices
● Professional Conduct: Maintain appropriate behavior
● NEP Compliance: Schools must adhere to NEP 2020 guidelines`,
  },
  {
    id: "platformFeatures",
    title: "7. Platform Features & Services",
    content: `7.1 Learning Management System (LMS)
● NEP-compliant educational content
● Course enrollment & progress tracking
● Assignment submission & grading
● AI-powered teacher assistant

7.2 Assessment & Proctoring
● AI-generated assessments
● Proctored exams
● Holistic Progress Cards
● Certificate issuance

7.3 Mentorship Platform
● Mentor-mentee matching
● Communication & guidance
● Progress tracking

7.4 Hiring Platform
● Job & internship postings
● Candidate-employer matching
● Coding interview platform
● Skill assessments

7.5 Community Features
● Posts, events, polls
● Groups and pages
● Content sharing & engagement
● Competitions and hackathons

Service Availability: All services are provided "as is". We may modify, suspend, or discontinue features.`,
  },
  {
    id: "assessmentProctoring",
    title: "8. Assessment & Proctoring Terms",
    content: `8.1 AI-Powered Proctoring
● Webcam & audio recording
● Facial recognition for ID verification
● Browser monitoring
● Behavior analysis for integrity

8.2 Assessment Integrity
● Complete assessments independently
● Unauthorized materials are prohibited
● Circumventing proctoring results in disqualification

8.3 Certificate Authenticity
● Certificates are based on AI and assessments
● Accuracy not guaranteed
● Misrepresentation is prohibited`,
  },
  {
    id: "mentorshipTerms",
    title: "9. Mentorship Terms",
    content: `● No Employment Relationship: Mentorship does not create employment
● Voluntary Participation
● No Liability for Advice: Skillheed not responsible for guidance
● User Discretion: Decisions based on mentorship are your responsibility
● Professional Conduct required
● Report inappropriate behavior immediately`,
  },
  {
    id: "hiringTerms",
    title: "10. Hiring Platform Terms",
    content: `10.1 For Job Seekers
● Profile info must be accurate
● Responsible for application content
● No job placement guarantee
● Professional interview conduct

10.2 For Employers
● Job postings must be legitimate
● Responsible for hiring decisions
● Verify candidate credentials
● No discrimination

10.3 Platform Role
Skillheed is a facilitator. We do not guarantee job posting accuracy or employment outcomes.`,
  },
  {
    id: "paymentSubscription",
    title: "11. Payment & Subscription",
    content: `11.1 Payment Terms
● Some features require payment
● Fees in INR
● Secure third-party processing
● You are responsible for taxes

11.2 Refund Policy
● Subject to platform refund policy
● Course fees may be non-refundable after milestones
● Technical issues may warrant refunds

11.3 Subscription Cancellation
● Cancel via account settings
● Effective at end of billing period
● No refunds for partial periods unless required by law`,
  },
  {
    id: "limitationLiability",
    title: "12. Limitation of Liability",
    content: `To the maximum extent allowed by law, Skillheed and Nickicon Information Technology Private Limited are not liable for:
● Indirect, incidental, special, consequential, or punitive damages
● Loss of profits, revenue, data, or business opportunities
● Errors in content or assessments
● Unauthorized access or alteration of data
● Third-party content or services
● Service interruptions
● Mentorship or hiring outcomes

Total liability shall not exceed the amount you paid in the last 12 months.`,
  },
  {
    id: "warrantiesDisclaimer",
    title: "13. Warranties Disclaimer",
    content: `Skillheed is provided "AS IS" and "AS AVAILABLE" without warranties, including:
● Merchantability or fitness for purpose
● Accuracy or reliability
● Uninterrupted operation
● Security or absence of viruses
● Achievement of goals
● Quality of mentorship or hiring services

Use Skillheed at your own risk.`,
  },
  {
    id: "terminationAccount",
    title: "14. Termination & Account Deletion",
    content: `14.1 Termination by Skillheed
● Violations of Terms or policies
● Fraudulent or illegal activity
● Extended inactivity
● Required by law

14.2 Termination by User
● Delete account via settings or support

14.3 Effect
● Access revoked
● Data handled per Privacy Policy
● Some data retained for compliance
● Payments generally non-refundable

14.4 Right to Appeal
● Contact Grievance Officer for appeal`,
  },
  {
    id: "userContentDMCA",
    title: "15. User-Generated Content & DMCA",
    content: `15.1 User Content Rights
● You retain ownership
● License granted to Skillheed
● Responsible for rights to uploaded content

15.2 Content Standards
● Comply with laws
● No IP infringement
● No offensive or harmful material
● Appropriate for educational environment

15.3 Copyright Infringement (DMCA)
● Notify Skillheed with description, location, contact, and signature
● Send DMCA notices to contact@skillheed.com`,
  },
  {
    id: "externalLinks",
    title: "16. External Links Disclaimer",
    content: `Skillheed may link to third-party websites. We are not responsible for:
● Content accuracy or practices
● Privacy policies
● Third-party products or services
● Damages from using external resources

Links do not imply endorsement; access at your own risk.`,
  },
  {
    id: "disputeResolution",
    title: "17. Dispute Resolution & Arbitration",
    content: `17.1 Informal Resolution
● Contact Grievance Officer first

17.2 Arbitration
● Binding arbitration per Arbitration and Conciliation Act, 1996
● Arbitration in Delhi, India
● Conducted in English
● Each party bears own costs

17.3 Class Action Waiver
● Disputes resolved individually, no class action`,
  },
  {
    id: "governingLaw",
    title: "18. Governing Law",
    content: `● Governed by Indian law
● Exclusive jurisdiction: courts in Delhi
● Applicable laws: IT Act 2000, DPDP Act 2023, Contract Act 1872
● International users responsible for local compliance`,
  },
  {
    id: "severabilityWaiver",
    title: "19. Severability & Waiver",
    content: `19.1 Severability
● Invalid provisions do not affect others

19.2 Waiver
● Failure to enforce rights is not a waiver

19.3 Entire Agreement
● Together with Privacy Policy, constitutes entire agreement`,
  },
  {
    id: "contactInformation",
    title: "20. Contact Information",
    content: `For inquiries:
Company: Nickicon Information Technology Private Limited
Brand: Skillheed
Email: support@skillheed.com
Phone:+917404626001
Head Office: Delhi, India
Website: skillheed.com
Grievance Officer: pradeep lakhan
Response time: 24-48 hours

I have read and accept the Terms & Conditions
Timestamp will be recorded upon acceptance

Skillheed: Comprehensive EdTech & hiring platform powered by AI, aligned with NEP 2020.
Hosting: AWS Cloud Infrastructure`,
  },
];

export default function TermsAndConditions() {
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-7xl mx-auto p-6 sm:p-10 bg-gray-50 rounded-3xl shadow-xl mt-8">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-8">
        <FileText className="w-8 h-8 text-blue-400" />
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
          Terms & Conditions
        </h1>
      </div>

      {/* Effective Date */}
      <p className="text-sm text-gray-500 mb-6">
        Effective Date: November 2025 | Last Updated: November 04, 2025
      </p>

      {/* Table of Contents */}
      <div className="mb-8 p-5 bg-white rounded-2xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">
          Table of Contents
        </h2>
        <ol className="list-decimal list-inside space-y-2 text-blue-600 font-medium">
          {sections.map((section) => (
            <li
              key={section.id}
              className="cursor-pointer hover:text-blue-700 hover:underline transition-colors"
              onClick={() =>
                document
                  .getElementById(section.id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {section.title}
            </li>
          ))}
        </ol>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {sections.map((section) => (
          <div
            key={section.id}
            id={section.id}
            className="bg-white rounded-2xl shadow-sm p-5 sm:p-7 hover:shadow-lg transition"
          >
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() => toggleSection(section.id)}
            >
              <h2 className="text-xl sm:text-2xl font-bold text-blue-700">
                {section.title}
              </h2>
              {openSections[section.id] ? (
                <ChevronUp className="w-5 h-5 text-blue-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-blue-00" />
              )}
            </div>
            {openSections[section.id] && (
              <p className="mt-4 text-gray-700 whitespace-pre-line text-sm sm:text-base">
                {section.content}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
