import React from 'react';
import PolicyPage from '../components/PolicyPage';

export function PrivacyPolicy() {
  return (
    <PolicyPage
      title="Privacy Policy of EBMA Foundation"
      effectiveDate="1st April, 2025"
      lastUpdated="1st April, 2025"
      sections={[
        {
          paragraphs: [
            'This Privacy Policy describes our policies and procedures on the collection, use, and disclosure of your information when you use our website and informs you about your privacy rights and how the law protects you.',
            'By using our Service, you agree to the collection and use of information in accordance with this Privacy Policy.',
          ],
        },
        {
          heading: 'Interpretation and Definitions',
          paragraphs: [
            'Interpretation: Words with capitalised initial letters have meanings defined under the conditions below. These definitions shall apply regardless of whether they appear in singular or plural.',
            'Definitions — For the purposes of this Privacy Policy:',
          ],
          items: [
            'Account means a unique account created for you to access our Service or parts of our Service.',
            'Affiliate means an entity that controls, is controlled by, or is under common control with us.',
            'NGO (referred to as “EBMA Foundation,” “we,” “us,” or “our”) refers to EBMA Foundation, No 5 Baruajhar, Chakarabasti, Dalgaon, Darrang Assam 784116.',
            'Cookies are small files placed on your device by a website for various purposes including tracking your activity and storing your preferences.',
            'Country refers to: India.',
            'Device means any device that can access the Service such as a computer, smartphone, or tablet.',
            'Personal Data is any information that relates to an identified or identifiable individual.',
            'Service refers to the Website operated by EBMA Foundation.',
            'Service Provider means any person or company who processes data on behalf of EBMA Foundation.',
            'Usage Data refers to data automatically collected from your use of the Service.',
            'Website refers to EBMA Foundation, accessible from www.ebmafoundation.com.',
            'You means the individual accessing the Service, or the legal entity on behalf of which the individual is using the Service.',
          ],
        },
        {
          heading: 'Collecting and Using Your Personal Data',
          paragraphs: [
            'Types of Data Collected — Personal Data: While using our Service, we may ask you to provide us with certain personally identifiable information, which may include but is not limited to:',
          ],
          items: [
            'Full Name',
            'Email Address',
            'Contact Number',
            'Postal Address',
            'Organisation/Institution (if applicable)',
            'Demographic Information',
            'Donation Details (if applicable)',
            'Feedback or Inquiries',
          ],
        },
        {
          heading: 'Usage Data',
          paragraphs: [
            'Usage Data is collected automatically and may include:',
          ],
          items: [
            'IP address',
            'Browser type and version',
            'Device information',
            'Pages visited and time spent',
            'Clickstream data',
            'Mobile operating system and device identifiers (for mobile users)',
          ],
        },
        {
          heading: 'Tracking Technologies and Cookies',
          paragraphs: [
            'We use Cookies and similar technologies such as:',
          ],
          items: [
            'Browser Cookies',
            'Web Beacons',
            'Persistent Cookies',
            'Session Cookies',
          ],
        },
        {
          heading: 'How Cookies Help Us',
          items: [
            'Authenticate users',
            'Save user preferences',
            'Improve site functionality',
            'Analyze usage data',
          ],
        },
        {
          heading: 'Use of Your Personal Data',
          paragraphs: [
            'You can set your browser to refuse Cookies, but this may limit your ability to use some features of the Service. EBMA Foundation may use your Personal Data for the following purposes:',
          ],
          items: [
            'To provide and maintain the Service',
            'To manage your account',
            'To process donations or contributions',
            'To respond to your inquiries and requests',
            'To send newsletters or event information (with your consent)',
            'To conduct internal analysis and research',
            'To comply with legal and regulatory obligations',
            'To improve our services and user experience',
          ],
        },
        {
          heading: 'Sharing Your Personal Data',
          paragraphs: ['We may share your personal data in the following cases:'],
          items: [
            'With Service Providers: For operations such as website hosting, email delivery, and payment processing.',
            'With Affiliates: To improve services or conduct joint activities.',
            'For Legal Requirements: To comply with legal obligations or requests from public authorities.',
            'In Business Transfers: During mergers, reorganisations, or transfer of activities.',
            'With Your Consent: For specific purposes you agree to.',
          ],
        },
        {
          heading: 'Retention of Your Personal Data',
          paragraphs: ['We will retain your data:'],
          items: [
            'As long as necessary for the purposes stated',
            'As required by law',
            'For internal analytics and security purposes',
          ],
        },
        {
          heading: 'Transfer & Security of Your Personal Data',
          paragraphs: [
            'Transfer of Your Personal Data: Your information may be stored and processed outside your location. We ensure appropriate safeguards and data protection measures are in place for international transfers.',
            'Security of Your Personal Data: We use industry-standard practices to protect your personal data, but no method is 100% secure. We cannot guarantee absolute security of your information.',
          ],
        },
        {
          heading: 'Your Data Protection Rights',
          paragraphs: ['You have the right to:'],
          items: [
            'Access your personal data',
            'Rectify incorrect data',
            'Withdraw consent',
            'Delete your data',
            'Object to or restrict processing',
          ],
        },
        {
          heading: 'Children’s Privacy, Links & Changes',
          paragraphs: [
            'To exercise these rights, please contact us at info@ebmafoundation.org / reza@ebmafoundation.org.',
            'Children’s Privacy: Our website is not directed at children under the age of 13. We do not knowingly collect data from minors without parental consent. If you believe your child has provided us with data, please contact us immediately.',
            'Links to Other Websites: Our Service may contain links to third-party websites. We are not responsible for the content or privacy practices of these websites.',
            'Changes to This Privacy Policy: We may update this Privacy Policy periodically. Changes will be posted on this page with a revised “Last Updated” date. Continued use of the Service constitutes your acceptance of the updated policy.',
          ],
        },
        {
          heading: 'Contact Us',
          paragraphs: [
            'If you have any questions about this Privacy Policy, you may contact us:',
          ],
          items: [
            'By email: info@ebmafoundation.org / reza@ebmafoundation.org',
            'By visiting our contact page.',
            'Our Address: EBMA Foundation, No 5 Baruajhar, Chakarabasti, Dalgaon, Darrang Assam 784116.',
          ],
        },
      ]}
    />
  );
}

export function DonationPolicy() {
  return (
    <PolicyPage
      title="Donation Policy"
      effectiveDate="1st April, 2025"
      lastUpdated="1st April, 2025"
      sections={[
        {
          heading: 'Introduction',
          paragraphs: [
            'The EBMA Foundation is committed to transforming lives through impactful interventions in health, education, and community development. In pursuit of our mission, we welcome and responsibly manage donations from individuals, High Net-Worth Individuals (HNIs), corporates (CSR), and other entities.',
            'This Donation Policy outlines the types of donations accepted, their governance, utilisation, and the process for receiving acknowledgment and tax-exempt certificates.',
          ],
        },
        {
          heading: 'Types of Donors',
          paragraphs: ['We accept contributions from the following donor categories:'],
          items: [
            'Individuals – One-time or recurring support from citizens who believe in our cause.',
            'High Net-Worth Individuals (HNIs) – Philanthropists and influential supporters providing substantial donations.',
            'Corporate Social Responsibility (CSR) Contributions – As per Section 135 of the Companies Act, 2013, we accept CSR funds for approved projects.',
          ],
        },
        {
          heading: 'Modes of Donation',
          paragraphs: [
            'One-Time Donations: Donors may contribute a lump-sum amount to support our programs or campaigns of their choice. These donations may be Restricted (designated for a specific program or initiative) or Unrestricted (utilised at the discretion of the Foundation for priority areas).',
            '1. Recurring Donations: Recurring monthly, quarterly, or annual contributions help ensure continuity in service delivery. These may be automatically debited through standing instructions or subscription platforms.',
            '2. Legacy Donations: We gratefully accept legacy donations through bequests in wills, gifts of property or investments, and endowments. Legacy donations can be designated as restricted or unrestricted. Donors are encouraged to consult with us in advance to ensure alignment with our mission and compliance with applicable laws.',
            '3. In-Kind Donations: EBMA Foundation accepts non-monetary donations that support our work — Goods (educational materials, medical equipment, clothes, etc.), Services (professional services such as legal, IT, marketing), and Real Estate/Assets (evaluated based on relevance and feasibility). Please contact our team before making an in-kind contribution to confirm acceptability and logistics.',
          ],
        },
        {
          heading: 'Use of Donations & Governance',
          paragraphs: [
            'Restricted Funds: Restricted donations will be used strictly for the purpose specified by the donor, subject to feasibility and alignment with EBMA’s objectives.',
            '1. Unrestricted Funds: Unrestricted funds are used where the need is greatest and may support operations, innovations, or emergencies.',
            '2. Fund Governance and Evaluation: All funds received are subject to a transparent governance mechanism overseen by a Finance and Compliance Committee within EBMA Foundation.',
          ],
          items: [
            'Internal audits conducted quarterly.',
            'Annual third-party financial audits.',
            'Monitoring and evaluation of funded projects using measurable impact indicators.',
            'Donor reports shared periodically for significant contributions.',
          ],
        },
        {
          heading: 'Donation Acknowledgment, Certificates, Refunds & Policy Review',
          items: [
            '3. Donation Acknowledgment and Tax Certificates: All donors will receive a donation receipt and certificate of acknowledgment via email or physical copy (upon request). Donations are eligible for tax exemptions under Section 80G of the Income Tax Act (for Indian taxpayers). CSR donations receive utilization and impact reports along with CSR Compliance Certificates. Legacy and HNI donations may receive customized reports and periodic updates.',
            '4. To obtain your donation certificate: Use the auto-generated link sent post-donation, or email info@ebmafoundation.org with your name, date, and donation reference number.',
            '5. Refund Policy: Donations once made are generally non-refundable, except in cases of erroneous transactions or duplicate payments. Refund requests must be submitted in writing within 7 days of the transaction to: info@ebmafoundation.org.',
            '6. Policy Review: This Donation Policy will be reviewed annually and updated as necessary to comply with legal changes and align with EBMA’s strategic goals.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'For any queries or assistance regarding donations, please contact: reza@ebmafoundation.org',
          ],
        },
      ]}
      footerNote="All donations to EBMA Foundation are eligible for 80G tax exemption and CSR contribution under CSR1."
    />
  );
}

export function DonationRefundPolicy() {
  return (
    <PolicyPage
      title="Donation Refund Policy"
      effectiveDate="1st April, 2025"
      lastUpdated="1st April, 2025"
      sections={[
        {
          paragraphs: [
            'At EBMA Foundation, we deeply value every contribution made towards our mission of uplifting communities through education, healthcare, and sustainable development. We strive to ensure that all donations are used effectively, ethically, and transparently. However, we recognise that there may be circumstances where a refund is requested. This policy outlines our approach to handling such requests.',
          ],
        },
        {
          heading: 'General Refund Policy',
          paragraphs: [
            'Donations made to EBMA Foundation are generally non-refundable, as they are immediately directed towards our ongoing projects and programs. However, exceptions may be made under the following circumstances:',
          ],
          items: [
            'Duplicate donations due to system errors or accidental multiple submissions.',
            'Erroneous transactions, such as incorrect amount entries.',
            'Fraudulent transactions or unauthorised use of the donor’s financial details.',
          ],
        },
        {
          heading: '1. Refund Eligibility Criteria',
          paragraphs: ['To be eligible for a refund, the request must meet all of the following conditions:'],
          items: [
            'The request is submitted within 7 calendar days from the date of donation.',
            'A valid reason for the refund is provided.',
            'The donation has not yet been utilised or allocated to a specific program, especially in the case of restricted funds.',
            'The donation does not fall under legacy, CSR, or in-kind categories, which are generally non-refundable due to legal and logistical considerations.',
          ],
        },
        {
          heading: '2. Non-Refundable Donations',
          paragraphs: ['The following donation types are typically non-refundable:'],
          items: [
            'Donations made through legacy giving (wills, property, or endowments).',
            'In-kind contributions including goods or services.',
            'Donations made as part of corporate CSR partnerships that are legally bound by agreements.',
            'Contributions that have already been allocated or reported as restricted program funds.',
          ],
        },
        {
          heading: '3. Refund Request Procedure',
          paragraphs: [
            'To initiate a refund request, please email us at ebmafoundation@gmail.com with the following details:',
          ],
          items: [
            'Full name of the donor',
            'Donation date and amount',
            'Payment method and transaction reference ID',
            'Reason for requesting a refund',
          ],
        },
        {
          heading: '4. Processing, Administrative Charges & Declines',
          paragraphs: [
            'Our team will verify the transaction and review the request within 10 working days. If approved, the refund will be processed via the original mode of payment and may take 7–14 business days to reflect in the donor’s account.',
            'Processing and Administrative Charges: In certain cases, bank or gateway charges incurred during the donation process may be deducted from the refunded amount.',
            '5. Right to Decline Refund Requests: EBMA Foundation reserves the right to decline refund requests if the request is made after 7 days of the transaction, there is insufficient information provided to validate the request, or the donation has already been allocated or utilised for its intended purpose.',
          ],
        },
        {
          heading: 'Contact for Assistance & Policy Updates',
          paragraphs: [
            'Email: reza@ebmafoundation.org | Phone: +91 96200 02481',
            'This Refund Policy is subject to change at the discretion of the EBMA Foundation management and will be updated on the website accordingly. We recommend reviewing this policy periodically.',
          ],
        },
      ]}
      footerNote="All donations to EBMA Foundation are eligible for 80G tax exemption and CSR contribution under CSR1."
    />
  );
}

export function TermsAndConditions() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      effectiveDate="1st April, 2025"
      lastUpdated="1st April, 2025"
      sections={[
        {
          heading: 'Terms and Conditions',
          paragraphs: [
            'Welcome to ebmafoundation.org, the official website of the Eliza Begum & Mahammad Ali Foundation (EBMA Foundation). These Terms and Conditions (“Terms”) govern your use of our website, services, and all digital content made available through this platform.',
            'Please read these Terms carefully before using the site. By accessing or using any part of the site, you agree to be bound by these Terms.',
          ],
        },
        {
          heading: 'General Information',
          items: [
            'Organisation Name: Eliza Begum & Mahammad Ali Foundation (EBMA Foundation)',
            'Registered Address: No 5 Baruajhar, Chakarabasti, Dalgaon, Darrang Assam 784116',
            'Website: https://ebmafoundation.org',
            'Contact Email: info@ebmafoundation.org / reza@ebmafoundation.org',
          ],
          paragraphs: [
            'EBMA Foundation is a not-for-profit entity operating under Indian laws, primarily engaged in providing access to cleft care, healthcare, and education in underserved communities.',
          ],
        },
        {
          heading: 'Use of the Website',
          paragraphs: [
            'You agree to use the website only for lawful purposes and in a way that does not infringe upon the rights of any third party, nor restrict or inhibit their use of the website. Prohibited activities include (but are not limited to):',
          ],
          items: [
            'Unauthorised commercial use of content.',
            'Uploading harmful or malicious content.',
            'Attempting to access unauthorised areas of the website.',
            'Violate any applicable laws or regulations',
            'Interfere with the security or proper functioning of the Website',
            'Upload malicious software or content',
            'Misrepresent your identity or affiliation',
            'Attempt unauthorised access to any part of the Website',
          ],
        },
        {
          heading: 'Donations & Intellectual Property Rights',
          paragraphs: [
            'Donations made through the Website are voluntary and non-refundable. By submitting a donation, you warrant that the information provided is accurate, authorise us or our third-party payment processors to process the payment, and acknowledge that donation receipts will be issued according to applicable tax laws. Please refer to our donation policy and donation refund policy for more details.',
            'Intellectual Property Rights: All content on this website including but not limited to text, images, graphics, logos, videos, and documents is the property of EBMA Foundation or its content providers and are protected by copyright, trademark, and other laws under Indian and international copyright laws. You may not copy, reproduce, distribute, display, or modify any material for commercial purposes without written permission.',
          ],
        },
        {
          heading: 'Information We Collect & Cookies Policy',
          paragraphs: [
            'a) Personal Information: Full Name, Email Address, Phone Number, Postal Address, PAN (for tax-deductible receipts), Payment Information (processed via secure third-party gateways).',
            'b) Non-Personal Information: IP Address, Browser Type, Operating System, Access Time and Date, Pages Visited, Referring Website.',
            'c) Cookies Policy: This website uses cookies to enhance user experience and track performance analytics. By using this website, you consent to the use of cookies. You may disable cookies through your browser settings.',
          ],
        },
        {
          heading: 'Third-Party Payment Gateways & Tax-Exempt Donations',
          paragraphs: [
            'Donations made through the site are processed via secure third-party gateways such as Instamojo, Razorpay, or others. EBMA Foundation does not store or have access to your full credit/debit card details.',
            'All donations made to EBMA Foundation are eligible for tax exemption under applicable laws (e.g., Section 80G of the Indian Income Tax Act). Donation receipts will be issued within 7 working days upon confirmation of payment. If you haven’t received the receipt of your donation please contact us at: info@ebmafoundation.org / reza@ebmafoundation.org.',
          ],
        },
        {
          heading: 'Disclaimers, Liability, Indemnification & Links',
          paragraphs: [
            'Disclaimer of Warranties: Provided “as is” without warranties of any kind.',
            'Limitation of Liability: To the fullest extent permitted by law, EBMA Foundation shall not be liable for any direct, indirect, incidental, or consequential damages arising from use/inability to use the website, unauthorised access, or interruptions/bugs.',
            'Indemnification: You agree to indemnify and hold harmless the EBMA Foundation, its officers, directors, and employees from any claims or damages resulting from your violation of these Terms.',
            'Links to Other Sites: We are not responsible for third-party content, privacy practices, or terms.',
            'User Contributions: Submitting feedback, testimonials, images, or written content grants EBMA Foundation a non-exclusive, royalty-free license to use, reproduce, and publish it for educational, awareness, or fundraising purposes.',
          ],
        },
        {
          heading: 'Changes, Governing Law & Contact Us',
          paragraphs: [
            'Changes & Amendments: We may revise or modify these Terms at any time with a revised “Effective Date.” Continued use signifies acceptance.',
            'Governing Law and Jurisdiction: Governed by the laws of India; disputes are subject to the courts located in Darrang, Guwahati, Assam.',
            'Contact Us: info@ebmafoundation.org / reza@ebmafoundation.org | EBMA Foundation, No 5 Baruajhar, Chakarabasti, Dalgaon, Darrang Assam 784116.',
          ],
        },
      ]}
      footerNote="Thank you for reading our terms & conditions."
    />
  );
}
